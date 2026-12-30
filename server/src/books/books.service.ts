import { Injectable } from '@nestjs/common';
import { Book } from './book.interface';

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private nextId = 1;

  findAll(): Book[] {
    return this.books;
  }

  create(title: string, author?: string): Book {
    const book: Book = {
      id: this.nextId++,
      title,
      author: (author ?? '').trim(),
    };
    this.books.push(book);
    return book;
  }
}