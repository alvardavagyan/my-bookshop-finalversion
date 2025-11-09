import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getBookById } from '../services/api';
import { useCart } from '../context/CartContext';

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    getBookById(id)
      .then(setBook)
      .catch(() => alert('Գիրքը չգտնվեց'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Բեռնվում է...</div>;
  if (!book) return <div>Գիրքը չգտնվեց</div>;

  return (
    <div className="book-details">
      <h1>{book.title}</h1>
      <p><strong>Հեղինակ:</strong> {book.author}</p>
      <p><strong>ISBN:</strong> {book.isbn}</p>
      <p><strong>Գին:</strong> {book.price} դրամ</p>
      <p><strong>Տարի:</strong> {book.publication_year}</p>
      <p><em>{book.description}</em></p>

      {book.stock_quantity > 0 ? (
        <button onClick={() => addToCart(book)} className="add-to-cart-btn">
          Ավելացնել զամբյուղ
        </button>
      ) : (
        <p style={{ color: 'red', fontWeight: 'bold' }}>Վերջացել է</p>
      )}
    </div>
  );
}