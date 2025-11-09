import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockBooks } from '../mockData/Data.js';
import { useAuth } from './AuthContext.jsx';  

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { isLoggedIn } = useAuth();  
    
    const [cartItems, setCartItems] = useState([]);
    const [message, setMessage] = useState(null);  

     useEffect(() => {
        if (!isLoggedIn && cartItems.length > 0) {
            setCartItems([]);
         }
    }, [isLoggedIn]);

    //  const addToCart = (bookId, quantity = 1) => {
    //     if (!isLoggedIn) {
    //         setMessage({ type: 'error', text: 'Գիրք ավելացնելու կամ զամբյուղ մուտք գործելու համար անհրաժեշտ է մուտք գործել։' });
    //         return; 
    //     }

    //     const existingItem = cartItems.find(item => item.book_id === bookId);
    //     const bookToAdd = mockBooks.find(book => book.book_id === bookId);

    //     if (!bookToAdd) return;

    //     let newCartItems;
    //     if (existingItem) {
    //         newCartItems = cartItems.map(item =>
    //             item.book_id === bookId
    //                 ? { ...item, quantity: item.quantity + quantity }
    //                 : item
    //         );
    //         setMessage({ type: 'success', text: `"${bookToAdd.title}" գրքի քանակն ավելացավ։` });
    //     } else {
    //         newCartItems = [
    //             ...cartItems,
    //             {
    //                 book_id: bookId,
    //                 title: bookToAdd.title,
    //                 author: bookToAdd.author,
    //                 price: bookToAdd.price,
    //                 quantity: quantity,
    //             },
    //         ];
    //         setMessage({ type: 'success', text: `"${bookToAdd.title}" գիրքն ավելացվեց զամբյուղ։` });
    //     }

    //     setCartItems(newCartItems);
    // };
    const addToCart = (book) => {
  setCartItems(prev => {
    const existing = prev.find(item => item.book_id === book.book_id);
    if (existing) {
      return prev.map(item =>
        item.book_id === book.book_id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
    return [...prev, { ...book, quantity: 1 }];
  });
};
    
     const increaseQuantity = (bookId) => {
        if (!isLoggedIn) return;
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.book_id === bookId ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const decreaseQuantity = (bookId) => {
        if (!isLoggedIn) return;
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.book_id === bookId ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item
            ).filter(item => item.quantity > 0)
        );
    };

    const removeFromCart = (bookId) => {
        if (!isLoggedIn) return;
        setCartItems(prevItems => prevItems.filter(item => item.book_id !== bookId));
    };

    const clearCart = () => {
        if (!isLoggedIn) return;
        setCartItems([]);
        setMessage({ type: 'info', text: 'Զամբյուղը դատարկվեց։' });
    };

    const getTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    };
    
    const contextValue = {
        cartItems,
        message,
        setMessage,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        getTotal
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);