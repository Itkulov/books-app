import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';
import { BooksService } from './books.service';
import type { Book } from './book.interface';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body() body: { title?: unknown; author?: unknown }): Book {
    const title = body?.title;
    if (typeof title !== 'string' || title.trim() === '') {
      throw new BadRequestException('Поле "title" обязательно и не должно быть пустым');
    }
    const author = typeof body?.author === 'string' ? body.author : '';
    return this.booksService.create(title.trim(), author);
  }
}