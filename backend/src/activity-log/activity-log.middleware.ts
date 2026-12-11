import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { PrismaService } from '../prisma/prisma.service.js';

/**
 * Enregistre chaque requête dans la table ActivityLog (exigence V.6).
 *
 * L'app mobile doit envoyer ces en-têtes à chaque requête :
 *   X-Platform     : android | ios | web
 *   X-Device       : modèle de l'appareil (ex. "Pixel 8")
 *   X-App-Version  : version de l'app (ex. "1.0.3")
 *
 * L'utilisateur est lu dans req.user, que le module d'authentification
 * remplira une fois la personne connectée (sinon userId reste vide).
 */
@Injectable()
export class ActivityLogMiddleware implements NestMiddleware {
  private readonly logger = new Logger(ActivityLogMiddleware.name);

  constructor(private readonly prisma: PrismaService) {}

  use(req: Request, res: Response, next: NextFunction) {
    // On attend la fin de la réponse pour connaître le code de retour
    // et l'utilisateur (l'auth s'exécute après ce middleware).
    res.on('finish', () => {
      void this.save(req, res.statusCode);
    });
    next();
  }

  private async save(req: Request, statusCode: number) {
    try {
      await this.prisma.orm.public.ActivityLog.create({
        userId: getUserId(req),
        platform: parsePlatform(req.header('x-platform')),
        device: clean(req.header('x-device')),
        appVersion: clean(req.header('x-app-version')),
        method: req.method,
        path: getRoutePath(req),
        statusCode,
      });
    } catch (error) {
      // Un log raté ne doit jamais faire planter l'application.
      this.logger.warn(`Impossible d'enregistrer le log : ${String(error)}`);
    }
  }
}

const PLATFORMS = ['android', 'ios', 'web'] as const;
type Platform = (typeof PLATFORMS)[number] | 'other';

function parsePlatform(value: string | undefined): Platform | null {
  if (!value) return null;
  const platform = value.trim().toLowerCase();
  return (PLATFORMS as readonly string[]).includes(platform)
    ? (platform as Platform)
    : 'other';
}

// Texte libre envoyé par le client : on le nettoie et on limite sa taille.
function clean(value: string | undefined): string | null {
  const text = value?.trim();
  return text ? text.slice(0, 100) : null;
}

/**
 * Renvoie le modèle de la route (ex. "/playlists/:id") au lieu de l'adresse
 * réelle (ex. "/playlists/123"). Ainsi, aucun jeton ou secret placé dans
 * l'URL ne peut se retrouver dans la base.
 * Si aucune route ne correspond (erreur 404), on n'enregistre pas l'adresse.
 */
function getRoutePath(req: Request): string {
  const route = (req as Request & { route?: { path?: unknown } }).route;
  if (typeof route?.path !== 'string') return '(route inconnue)';
  return req.baseUrl + route.path;
}

function getUserId(req: Request): string | null {
  const user = (req as Request & { user?: { id?: unknown } }).user;
  return typeof user?.id === 'string' ? user.id : null;
}
