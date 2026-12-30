import { useState, type FormEvent } from 'react';
import { type Book, createBook } from '../api';

interface Props {
  onCreated: (book: Book) => void;
}

export function BookForm({ onCreated }: Props) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (title.trim() === '') {
      setError('Название не должно быть пустым');
      return;
    }
    setSubmitting(true);
    try {
      const created = await createBook(title.trim(), author.trim());
      onCreated(created);
      setTitle('');
      setAuthor('');
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Ошибка отправки';
    setError(msg);
  } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
      <input placeholder="Название" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Автор (необязательно)" value={author} onChange={(e) => setAuthor(e.target.value)} />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Отправка…' : 'Добавить'}
      </button>
      {error && <span style={{ color: 'crimson', width: '100%' }}>{error}</span>}
    </form>
  );
}