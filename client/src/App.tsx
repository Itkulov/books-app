import { useEffect, useState } from 'react';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';
import { type Book, getBooks } from './api';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getBooks();
      setBooks(data);
    } catch {
      setError('Не удалось загрузить список');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreated = (book: Book) => {
    setBooks((prev) => [...prev, book]);
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filteredBooks = normalizedQuery
    ? books.filter(
        (b) =>
          b.title.toLowerCase().includes(normalizedQuery) ||
          b.author.toLowerCase().includes(normalizedQuery),
      )
    : books;

  return (
    <div style={{ maxWidth: 640, margin: '2rem auto', fontFamily: 'system-ui, sans-serif', padding: '0 1rem' }}>
      <h1>Книги</h1>
      <BookForm onCreated={handleCreated} />
      <BookList
        books={filteredBooks}
        total={books.length}
        loading={loading}
        error={error}
        query={query}
        onQueryChange={setQuery}
      />
    </div>
  );
}

export default App;