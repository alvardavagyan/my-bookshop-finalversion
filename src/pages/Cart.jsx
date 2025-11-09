import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';  

 const containerStyle = {
    maxWidth: '900px',
    margin: '40px auto',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
};

const titleStyle = {
    textAlign: 'center',
    color: '#38761D',
    marginBottom: '25px',
    borderBottom: '2px solid #E0E0E0',
    paddingBottom: '10px',
};

const emptyStyle = {
    textAlign: 'center',
    color: '#888',
    padding: '50px 0',
};

const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 0',
    borderBottom: '1px solid #eee',
};

const controlsStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
};

const buttonStyle = {
    padding: '5px 10px',
    cursor: 'pointer',
    backgroundColor: '#f4f4f4',
    border: '1px solid #ccc',
    borderRadius: '4px',
};

const removeButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#ffdddd',
    color: '#cc0000',
    border: '1px solid #cc0000',
};

const totalStyle = {
    textAlign: 'right',
    fontSize: '1.4em',
    fontWeight: 'bold',
    marginTop: '20px',
    paddingTop: '15px',
    borderTop: '2px dashed #E0E0E0',
};

const checkoutButtonStyle = {
    display: 'block',
    width: '100%',
    padding: '12px',
    marginTop: '20px',
    backgroundColor: '#38761D',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.1em',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
};


const CartPage = () => {
    const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, getTotal } = useCart();
    const { isLoggedIn } = useAuth();  
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (!isLoggedIn) {
             navigate('/auth');
        } else {
             navigate('/checkout');
        }
    };

    if (cartItems.length === 0) {
        return (
            <div style={containerStyle}>
                <h2 style={titleStyle}>🛒 Ձեր Զամբյուղը</h2>
                <p style={emptyStyle}>Ձեր զամբյուղը դատարկ է։</p>
            </div>
        );
    }

    return (
        <div style={containerStyle}>
            <h2 style={titleStyle}>🛒 Ձեր Զամբյուղը</h2>

            {cartItems.map(item => (
                <div key={item.book_id} style={itemStyle}>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 'bold' }}>{item.title}</div>
                        <div style={{ fontSize: '0.9em', color: '#666' }}>{item.author}</div>
                    </div>
                    
                    <div style={controlsStyle}>
                        <button 
                            onClick={() => decreaseQuantity(item.book_id)} 
                            style={buttonStyle}
                        >
                            -
                        </button>
                        <span>{item.quantity}</span>
                        <button 
                            onClick={() => increaseQuantity(item.book_id)} 
                            style={buttonStyle}
                        >
                            +
                        </button>
                        <span style={{ minWidth: '70px', textAlign: 'right', fontWeight: 'bold' }}>
                            ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <button 
                            onClick={() => removeFromCart(item.book_id)} 
                            style={removeButtonStyle}
                        >
                            Ջնջել
                        </button>
                    </div>
                </div>
            ))}

            <div style={totalStyle}>
                Ընդհանուր գումար: ${getTotal().toFixed(2)}
            </div>

            <button 
                style={checkoutButtonStyle}
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
            >
                 {isLoggedIn ? 'Շարունակել պատվերը (Checkout)' : 'Մուտք գործել (Checkout)'}
            </button>
        </div>
    );
};

export default CartPage;