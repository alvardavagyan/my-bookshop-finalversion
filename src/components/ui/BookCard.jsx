// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useCart } from '../../context/CartContext.jsx';
// import { useAuth } from '../../context/AuthContext.jsx'; 

//  const cardStyle = {
//     border: '1px solid #ddd',
//     borderRadius: '8px',
//     padding: '15px',
//     marginBottom: '20px',
//     textAlign: 'center',
//     backgroundColor: 'white',
//     boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
//     transition: 'transform 0.3s',
// };

// const titleStyle = {
//     fontSize: '1.2em',
//     fontWeight: 'bold',
//     color: '#38761D',
//     marginBottom: '5px',
//     cursor: 'pointer',
// };

// const authorStyle = {
//     fontSize: '0.9em',
//     color: '#555',
//     marginBottom: '10px',
// };

// const priceStyle = {
//     fontSize: '1.4em',
//     color: '#cc0000',
//     marginBottom: '10px',
//     fontWeight: 'bold',
// };

// const buttonBaseStyle = {  
//     padding: '10px 15px',
//     color: 'white',
//     border: 'none',
//     borderRadius: '4px',
//     cursor: 'pointer',
//     fontSize: '1em',
//     transition: 'background-color 0.3s, opacity 0.3s',
//     width: '100%', 
// };

// const buttonEnabledStyle = {
//     ...buttonBaseStyle,
//     backgroundColor: '#38761D',
// };

// const buttonDisabledStyle = {
//     ...buttonBaseStyle,
//     backgroundColor: '#888',  
//     cursor: 'not-allowed',
//     opacity: 0.7,
// };


// const BookCard = ({ book }) => {
//     const navigate = useNavigate();
//     const { addToCart, setMessage } = useCart();  
//     const { isLoggedIn } = useAuth();

//     const handleButtonClick = (e) => {
//         e.stopPropagation();  

//         if (!isLoggedIn) {
//              setMessage({ type: 'error', text: 'Զամբյուղ ավելացնելու համար անհրաժեշտ է մուտք գործել։' });
//             return;
//         }

//         if (book.stock_quantity === 0) {
//              setMessage({ type: 'warning', text: 'Ցավոք, այս գիրքը պահեստում չկա։' });
//              return;
//         }

//          addToCart(book.book_id);
//     };

//     const isAvailable = book.stock_quantity > 0;
//     const buttonText = isAvailable ? 'Ավելացնել զամբյուղ' : 'Պահեստում չկա';
    
//      const currentButtonStyle = isLoggedIn && isAvailable ? buttonEnabledStyle : buttonDisabledStyle;

//     return (
//         <div 
//             style={cardStyle} 
//             onClick={() => navigate(`/books/${book.book_id}`)}
//         >
//             <div style={{ height: '150px', backgroundColor: '#f0f0f0', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', fontSize: '0.8em' }}>
                
//             </div>

//             <h3 style={titleStyle}>
//                 {book.title}
//             </h3>
//             <p style={authorStyle}>{book.author}</p>
//             <p style={priceStyle}>${book.price.toFixed(2)}</p>

//             <button 
//                 onClick={handleButtonClick}
//                 style={currentButtonStyle}
//                 disabled={!isLoggedIn || !isAvailable}  
//             >
//                 {buttonText}
//             </button>
//         </div>
//     );
// };

// export default BookCard;
export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p><strong>{book.price} դրամ</strong></p>
      <p style={{ color: book.stock_quantity > 0 ? 'green' : 'red' }}>
        {book.stock_quantity > 0 ? `${book.stock_quantity} հատ` : 'Վերջացել է'}
      </p>
    </div>
  );
}