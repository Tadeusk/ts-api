import { IBookRepository } from '../repositories/bookRepository.js';

export class BookService {
    // We pass the repository through the constructor
    constructor(private bookRepository: IBookRepository) {}

    async getAllBooks() {
        return await this.bookRepository.findAll();
    }

    async createBook(data: { title: string; author: string }) {
        return await this.bookRepository.create(data.title, data.author);
    }

    async deleteBook( id: number ) {
        return await this.bookRepository.delete(id);
    }
}