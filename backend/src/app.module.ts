import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ActivityLogMiddleware } from './activity-log/activity-log.middleware.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [PrismaModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Enregistre toutes les requêtes, sur toutes les routes.
    consumer.apply(ActivityLogMiddleware).forRoutes('*');
  }
}
