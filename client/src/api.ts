export interface Book {
  id: number;
  title: string;
  author: string;
}

export async function getBooks(): Promise<Book[]> {
  const res = await fetch('/api/books');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

export async function createBook(title: string, author: string): Promise<Book> {
  const res = await fetch('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, author }),
  });
  if (!res.ok) {
    let message = 'Ошибка ' + res.status;
    try {
      const data = await res.json();
      if (data && typeof data.message === 'string') {
        message = data.message;
      }
    } catch {
      // тело не JSON
    }
    if (res.status === 502 || res.status === 503) {
      message = 'Сервер недоступен';
    }
    throw new Error(message);
  }
  return res.json();
}