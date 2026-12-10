import { Injectable } from '@nestjs/common';
import { db } from '../prisma/db.js';

@Injectable()
export class UsersService {
  async create(email: string, username: string) {
    return db.orm.public.User.create({
      email,
      username,
    });
  }

  async findAll() {
    return db.orm.public.User.all();
  }
}