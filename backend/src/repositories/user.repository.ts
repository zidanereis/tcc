import { PrismaClient } from "../generated/prisma";
import { CreateUserDTO, UpdateUserDTO, User } from "../models/user.model";

const prisma = new PrismaClient();

export class UserRepository {
  async findAll(): Promise<User[]> {
    return await prisma.user.findMany();
  }

  async findById(id: number): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { id }
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email }
    });
  }

  async create(data: CreateUserDTO): Promise<User> {
    return await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.password
      }
    });
  }

  async update(id: number, data: UpdateUserDTO): Promise<User> {
    return await prisma.user.update({
      where: { id },
      data
    });
  }

  async delete(id: number): Promise<void> {
    await prisma.user.delete({
      where: { id }
    });
  }
}
