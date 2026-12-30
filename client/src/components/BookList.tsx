import type { Book } from '../api';

interface Props {
  books: Book[];
  total: number;
  loading: boolean;
  error: string | null;
  query: string;
  onQueryChange: (value: string) => void;
}

export function BookList({ books, total, loading, error, query, onQueryChange }: Props) {
  if (loading) return <p>Загрузка…</p>;
  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;
  if (total === 0) return <p>Пока нет книг. Добавьте первую.</p>;

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
        <input
          placeholder="Поиск по названию или автору"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
        <span>
          Показано {books.length} из {total}
        </span>
      </div>
      {books.length === 0 ? (
        <p>Ничего не найдено</p>
      ) : (
        <ul>
          {books.map((b) => (
            <li key={b.id}>
              <strong>{b.title}</strong>
              {b.author ? ` — ${b.author}` : ''}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}