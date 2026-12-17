import { BadRequestException, Controller, Get, Param, Query } from '@nestjs/common';
import { TracksService } from './tracks.service.js';

@Controller('tracks')
export class TracksController {
  constructor(private readonly tracksService: TracksService) {}

  // GET /tracks/search?q=<track, artist or album to search for>
  @Get('search')
  search(@Query('q') q: string) {
    if (!q?.trim()) {
      throw new BadRequestException('The q parameter is required');
    }
    return this.tracksService.search(q.trim());
  }

// GET /tracks/<id>
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tracksService.findOne(id);
  }
}
