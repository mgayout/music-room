import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(email: string, username: string) {
    return this.prisma.orm.public.User.create({
      email,
      username,
    });
  }

  async findAll() {
    return this.prisma.orm.public.User.all();
  }
}
