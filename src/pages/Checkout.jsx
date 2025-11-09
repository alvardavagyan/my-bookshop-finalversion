import React, { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx'; 
import { useNavigate } from 'react-router-dom';

 const containerStyle = {
    maxWidth: '1000px',
    margin: '40px auto',
    padding: '30px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
    display: 'flex',
    gap: '30px',
};

const formSectionStyle = {
    flex: 2, 
    paddingRight: '30px',
    borderRight: '1px solid #eee',
};

const summarySectionStyle = {
    flex: 1, 
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '6px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
};

const titleStyle = {
    color: '#38761D',
    borderBottom: '2px solid #38761D',
    paddingBottom: '10px',
    marginBottom: '20px',
};

const inputGroupStyle = {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
};

const inputStyle = {
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '1em',
};

const summaryItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '5px 0',
    fontSize: '0.9em',
};

const totalStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '1.3em',
    fontWeight: 'bold',
    borderTop: '1px solid #ddd',
    paddingTop: '10px',
    marginTop: '10px',
};

const submitButtonStyle = {
    width: '100%',
    padding: '15px',
    backgroundColor: '#cc0000', 
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.2em',
    cursor: 'pointer',
    marginTop: '20px',
    fontWeight: 'bold',
};

 const SHIPPING_COST = 5.00; 

const CheckoutPage = () => {
    const { user, isLoggedIn } = useAuth();
    const { cartItems, getTotal, clearCart, setMessage } = useCart();
    const navigate = useNavigate();

     
    if (isLoggedIn && !user) {
        return <div style={{ textAlign: 'center', padding: '100px' }}>Օգտատիրոջ տվյալների բեռնում...</div>;
    }
    
     if (cartItems.length === 0) {
        navigate('/cart', { replace: true });
        return <div style={{ textAlign: 'center', padding: '100px' }}>Վերահղում դեպի զամբյուղ...</div>;
    }

     const getDefaultName = () => {
        return user?.email?.split('@')[0] || '';
    };

    const [formData, setFormData] = useState({
         name: getDefaultName(), 
        address: '', 
        city: '',
        zip: '',
        country: 'Հայաստան', 
        paymentMethod: 'card',
        cardName: '',
        cardNumber: '',
        cardExpiry: '',
        cardCVC: '',
    });
    

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

         if (!formData.name || !formData.address || !formData.city || !formData.zip) {
             setMessage({ type: 'error', text: 'Խնդրում ենք լրացնել բոլոր պարտադիր առաքման դաշտերը։' });
             return;
        }

        if (formData.paymentMethod === 'card' && (!formData.cardNumber || !formData.cardExpiry || !formData.cardCVC)) {
             setMessage({ type: 'error', text: 'Խնդրում ենք լրացնել վճարային տվյալները։' });
             return;
        }

         
        try {
            
             console.log('Order Data Submitted:', { 
                items: cartItems, 
                user: user.email, 
                shipping: formData,
                total: getTotal() + SHIPPING_COST
            });
            
             clearCart();
            setMessage({ type: 'success', text: '✅ Ձեր պատվերը հաջողությամբ ձևակերպված է։' });

            //   դեպի գլխավոր էջ
            navigate('/', { replace: true }); 

        } catch (error) {
            setMessage({ type: 'error', text: 'Պատվերի ձևակերպման սխալ։ Խնդրում ենք նորից փորձել։' });
        }
    };

    const subtotal = getTotal();
    const finalTotal = subtotal + SHIPPING_COST;

    return (
        <div style={containerStyle}>
            
            <section style={formSectionStyle}>
                <h2 style={titleStyle}>1. Առաքման Տվյալներ</h2>
                <form onSubmit={handlePlaceOrder} id="checkout-form">
                    
                    <div style={inputGroupStyle}>
                        <label>Անուն/Ազգանուն</label>
                         <input 
                            type="text" 
                            name="name" 
                            value={formData.name} 
                            onChange={handleChange} 
                            style={inputStyle} 
                            required 
                        />
                    </div>
                    
                    <div style={inputGroupStyle}>
                        <label>Հասցե (Փողոց, Տուն)</label>
                        <input type="text" name="address" value={formData.address} onChange={handleChange} style={inputStyle} required />
                    </div>

                    <div style={{ display: 'flex', gap: '15px' }}>
                        <div style={{ ...inputGroupStyle, flex: 1 }}>
                            <label>Քաղաք/Գյուղ</label>
                            <input type="text" name="city" value={formData.city} onChange={handleChange} style={inputStyle} required />
                        </div>
                        <div style={{ ...inputGroupStyle, flex: 1 }}>
                            <label>Փոստային Կոդ</label>
                            <input type="text" name="zip" value={formData.zip} onChange={handleChange} style={inputStyle} required />
                        </div>
                    </div>
                    
                    <div style={inputGroupStyle}>
                        <label>Երկիր</label>
                        <input type="text" name="country" value={formData.country} onChange={handleChange} style={inputStyle} disabled />
                    </div>

                    <h2 style={{ ...titleStyle, marginTop: '40px' }}>2. Վճարման Տեսակ</h2>
                    
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <label>
                            <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleChange} /> 
                            Քարտով
                        </label>
                        <label>
                            <input type="radio" name="paymentMethod" value="cash" checked={formData.paymentMethod === 'cash'} onChange={handleChange} /> 
                            Կանխիկ (Առաքման ժամանակ)
                        </label>
                    </div>

                    {formData.paymentMethod === 'card' && (
                        <>
                            <div style={inputGroupStyle}>
                                <label>Քարտի Անուն</label>
                                <input type="text" name="cardName" value={formData.cardName} onChange={handleChange} style={inputStyle} required />
                            </div>
                            <div style={inputGroupStyle}>
                                <label>Քարտի համար</label>
                                <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleChange} style={inputStyle} required />
                            </div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ ...inputGroupStyle, flex: 1 }}>
                                    <label>Ժամկետ (MM/YY)</label>
                                    <input type="text" name="cardExpiry" value={formData.cardExpiry} onChange={handleChange} style={inputStyle} required />
                                </div>
                                <div style={{ ...inputGroupStyle, flex: 1 }}>
                                    <label>CVC</label>
                                    <input type="text" name="cardCVC" value={formData.cardCVC} onChange={handleChange} style={inputStyle} required />
                                </div>
                            </div>
                        </>
                    )}

                </form>
            </section>

            <section style={summarySectionStyle}>
                <h3 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '10px' }}>Պատվերի Ամփոփում</h3>
                
                {cartItems.map(item => (
                    <div key={item.book_id} style={summaryItemStyle}>
                        <span>{item.title} ({item.quantity}x)</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                ))}

                <div style={{ height: '1px', backgroundColor: '#ddd', margin: '10px 0' }} />

                <div style={summaryItemStyle}>
                    <span>Ենթագումար</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={summaryItemStyle}>
                    <span>Առաքում</span>
                    <span>${SHIPPING_COST.toFixed(2)}</span>
                </div>
                
                <div style={totalStyle}>
                    <span>Վերջնական Գումար</span>
                    <span>${finalTotal.toFixed(2)}</span>
                </div>

                <button 
                    type="submit" 
                    form="checkout-form" 
                    style={submitButtonStyle}
                >
                    Վճարել (${finalTotal.toFixed(2)})
                </button>
            </section>
        </div>
    );
};

export default CheckoutPage;