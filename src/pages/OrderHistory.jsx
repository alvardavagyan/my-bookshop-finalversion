// src/pages/OrderHistory.jsx
import { useState, useEffect } from 'react';
import { getToken } from '../services/auth';
import { useNavigate } from 'react-router-dom';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = getToken();
        if (!token) {
          navigate('/auth');
          return;
        }

        const res = await fetch('http://localhost:3000/orders', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!res.ok) throw new Error('Չհաջողվեց բեռնել պատվերները');

        const data = await res.json();
        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  if (loading) return <div style={{ padding: '50px', textAlign: 'center' }}>Բեռնվում է...</div>;
  if (error) return <div style={{ padding: '50px', color: 'red', textAlign: 'center' }}>{error}</div>;

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '30px' }}>
        Իմ Պատվերները
      </h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', background: '#f8f9fa', borderRadius: '12px' }}>
          <p style={{ fontSize: '18px', color: '#7f8c8d' }}>Դեռ պատվեր չունեք</p>
          <a href="/books" style={{ color: '#3498db', fontWeight: 'bold' }}>Գնել գրքեր →</a>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {orders.map((order) => (
            <div
              key={order.order_id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '12px',
                padding: '20px',
                backgroundColor: '#fff',
                boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <div>
                  <strong>Պատվերի №</strong> {order.order_id}
                </div>
                <div style={{ color: '#27ae60', fontWeight: 'bold' }}>
                  {order.status === 'delivered' && 'Առաքված'}
                  {order.status === 'pending' && 'Սպասվում է'}
                  {order.status === 'shipped' && 'Առաքվում է'}
                  {order.status === 'cancelled' && 'Չեղարկված'}
                </div>
              </div>

              <div style={{ marginBottom: '10px' }}>
                <strong>Ամսաթիվ:</strong> {new Date(order.order_date).toLocaleDateString('hy-AM')}
              </div>

              <div style={{ marginBottom: '10px' }}>
                <strong>Ընդհանուր գումար:</strong> {order.total_amount} AMD
              </div>

              <div style={{ marginBottom: '15px' }}>
                <strong>Առաքման հասցե:</strong> {order.shipping_address}
              </div>

              <details style={{ cursor: 'pointer' }}>
                <summary style={{ color: '#3498db', fontWeight: 'bold' }}>
                  Ցուցադրել գրքերը ({order.items?.length || 0})
                </summary>
                <div style={{ marginTop: '10px', paddingLeft: '20px' }}>
                  {order.items?.map((item, i) => (
                    <div key={i} style={{ borderBottom: '1px solid #eee', padding: '8px 0' }}>
                      <strong>{item.title}</strong> × {item.quantity} հատ = {item.unit_price * item.quantity} AMD
                    </div>
                  ))}
                </div>
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}