export interface Book {
    id: number;
    title: string;
    author: string;
}


export interface IBookRepository {
    findAll(): Promise<Book[]>;
    create(title: string, author: string): Promise<Book>;
    delete(id: number): Promise<Book>;
}
