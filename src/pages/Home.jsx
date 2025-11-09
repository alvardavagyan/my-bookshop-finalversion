import { useState, useEffect } from 'react';
import { getBooks } from '../services/api';
import BookCard from '../components/ui/BookCard';
import { Link } from 'react-router-dom';

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  getBooks()
    .then(data => {
      console.log('Books loaded:', data); // ← ստուգիր
      setBooks(data);
    })
    .catch(err => {
      console.error('Error:', err);
      setError(err.message);
    })
    .finally(() => setLoading(false));
}, []);

  if (loading) return <div>Բեռնվում է...</div>;

  return (
    <div style={{ display: 'grid', gap: '20px' }}>
      <h1>Գրքեր</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {books.map(book => (
          <Link key={book.book_id} to={`/book/${book.book_id}`} style={{ textDecoration: 'none' }}>
            <BookCard book={book} />
          </Link>
        ))}
      </div>
    </div>
  );
}