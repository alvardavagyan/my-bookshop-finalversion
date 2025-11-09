import { useState } from 'react';
import { createBook } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [form, setForm] =  useState({
    title: '', author: '', isbn: '', price: '', stock_quantity: '0',
    description: '', publication_year: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createBook({
        ...form,
        price: parseFloat(form.price),
        stock_quantity: parseInt(form.stock_quantity),
        publication_year: form.publication_year ? parseInt(form.publication_year) : null
      });
      alert('Գիրքը հաջողությամբ ավելացվեց!');
      setForm({ title: '', author: '', isbn: '', price: '', stock_quantity: '0', description: '', publication_year: '' });
    } catch (err) {
      alert('Սխալ: ' + err.message);
    }
  };

if (!user || user.user_type !== 'admin') {
  return <div style={{ padding: '20px', color: 'red' }}>Հասանելի է միայն admin-ին</div>;
}

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
      <h2>Ավելացնել Նոր Գիրք</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Վերնագիր" value={form.title} onChange={handleChange} required style={styles.input} />
        <input name="author" placeholder="Հեղինակ" value={form.author} onChange={handleChange} required style={styles.input} />
        <input name="isbn" placeholder="ISBN" value={form.isbn} onChange={handleChange} style={styles.input} />
        <input name="price" type="number" step="0.01" placeholder="Գին" value={form.price} onChange={handleChange} required style={styles.input} />
        <input name="stock_quantity" type="number" placeholder="Քանակ" value={form.stock_quantity} onChange={handleChange} required style={styles.input} />
        <textarea name="description" placeholder="Նկարագրություն" value={form.description} onChange={handleChange} style={styles.textarea} />
        <input name="publication_year" type="number" placeholder="Հրատարակման տարի" value={form.publication_year} onChange={handleChange} style={styles.input} />
        <button type="submit" style={styles.button}>Ավելացնել Գիրք</button>
      </form>
    </div>
  );
}

const styles = {
  input: { width: '100%', padding: '10px', margin: '8px 0', borderRadius: '5px', border: '1px solid #ccc' },
  textarea: { width: '100%', padding: '10px', margin: '8px 0', borderRadius: '5px', border: '1px solid #ccc', minHeight: '80px' },
  button: { width: '100%', padding: '12px', background: '#2c3e50', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer' }
};

