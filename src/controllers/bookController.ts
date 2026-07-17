import { Request, Response } from 'express';
import { z } from 'zod';
import { BookService } from '../services/bookService.js';
import { PrismaBookRepository } from '../repositories/prismaBookRepository.js';

// 1. Initialize our service chain
const bookRepository = new PrismaBookRepository();
const bookService = new BookService(bookRepository);

// 2. Define the schema validation
const BookSchema = z.object({
    title: z.string(),
    author: z.string()
});

export class BookController {
    static async getBooks(req: Request, res: Response) {
        try {
            const books = await bookService.getAllBooks();
            res.status(200).json(books);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    static async createBook(req: Request, res: Response) {
        try {
            const result = BookSchema.safeParse(req.body);
            if (!result.success) {
                res.status(400).json({ error: "Invalid data structure" });
                return;
            }

            const newBook = await bookService.createBook(result.data);
            res.status(201).json(newBook);
        } catch (error) {
            res.status(500).json({ error: "Failed to create book" });
        }
    }

static async deleteBook(req: Request, res: Response) {
        try {
            const bookId = parseInt(req.params.id, 10);

            if (isNaN(bookId)) {
                res.status(400).json({ error: "Invalid book ID format" });
                return;
            }

            const deletedBook = await bookService.deleteBook(bookId);
            res.status(200).json({ message: "Book deleted successfully", book: deletedBook });
        } catch (error: any) {
        console.error("❌ REAL ERROR UNDER THE HOOD:", error); // 👈 ADD THIS LINE TO DEBUG

        if (error.code === 'P2025') {
            res.status(404).json({ error: "Book not found" });
            return;
        }
        res.status(500).json({ error: "Failed to delete book" });
    }
    }
}