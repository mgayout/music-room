import { BadGatewayException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

// Shape of a track in Deezer's response (only the fields we use)
type DeezerTrack = {
  id: number;
  title: string;
  duration: number; // in seconds
  preview: string;
  artist: { name: string };
  album: { title: string; cover_medium: string };
};

@Injectable()
export class TracksService {
  constructor(private readonly prisma: PrismaService) {}

  async search(q: string) {
    // 1. Ask Deezer
    const url = `https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=20`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new BadGatewayException('Deezer is not responding');
    }
    const body = (await response.json()) as { data?: DeezerTrack[] };

    // 2. Save each track (if it does not exist yet)
    const tracks = [];
    for (const item of body.data ?? []) {
      tracks.push(await this.saveTrack(item));
    }
    return tracks;
  }

    async findOne(id: string) {
    // 1. Look for the track in our database
    const track = await this.prisma.orm.public.Track.first({ id });

    // 2. Not found → 404
    if (!track) {
      throw new NotFoundException('Track not found');
    }

    // 3. Ask Deezer for a fresh preview link (the stored one may be expired)
    const response = await fetch(`https://api.deezer.com/track/${track.externalId}`);
    if (!response.ok) {
      return track; // Deezer is down: return what we have
    }
    const item = (await response.json()) as DeezerTrack;

    // 4. Save the fresh link and return the updated track
    return this.prisma.orm.public.Track
      .where({ id: track.id })
      .update({ previewUrl: item.preview });
  }

  private async saveTrack(item: DeezerTrack) {
    const externalId = String(item.id);

    // Already in the database? Return it as is.
    const existing = await this.prisma.orm.public.Track
      .where({ source: 'deezer', externalId })
      .first();
    if (existing) {
  // Deezer's preview links expire after ~15 min: refresh it
      return this.prisma.orm.public.Track
        .where({ id: existing.id })
        .update({ previewUrl: item.preview });
}

    // Otherwise, create it.
    return this.prisma.orm.public.Track.create({
      source: 'deezer',
      externalId,
      title: item.title,
      artist: item.artist.name,
      album: item.album.title,
      durationMs: item.duration * 1000, // Deezer gives seconds
      coverUrl: item.album.cover_medium,
      previewUrl: item.preview,
    });
  }
}
