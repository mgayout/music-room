import { Injectable, OnApplicationShutdown } from '@nestjs/common';
import { db } from './db.js';

/**
 * Accès à la base de données pour les services NestJS.
 *
 * Usage dans un service :
 *   constructor(private readonly prisma: PrismaService) {}
 *   this.prisma.orm.public.User.all()
 *   this.prisma.db.transaction(async (tx) => { ... })
 */
@Injectable()
export class PrismaService implements OnApplicationShutdown {
  /** Le client Prisma complet (transactions, SQL...). */
  readonly db = db;

  /** Raccourci vers les modèles : this.prisma.orm.public.User */
  get orm() {
    return db.orm;
  }

  /** Ferme proprement les connexions quand le serveur s'arrête. */
  async onApplicationShutdown() {
    await db.close();
  }
}
