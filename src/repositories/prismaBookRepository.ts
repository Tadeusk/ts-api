import { PrismaClient } from '@prisma/client';
import { IBookRepository, Book } from './bookRepository';

const prisma = new PrismaClient();

export class PrismaBookRepository implements IBookRepository {
    async findAll(): Promise<Book[]> {
        return await prisma.book.findMany();
    }

    async create(title: string, author: string): Promise<Book> {
        return await prisma.book.create({
            data: { title, author }
        });
    }

    async delete(id: number): Promise<Book> {
        return await prisma.book.delete({
            where: { id }
        });
    }
}