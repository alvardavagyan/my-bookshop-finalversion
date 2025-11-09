import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';

 const headerStyle = {
    backgroundColor: '#38761D',  
    color: 'white',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
};

const logoStyle = {
    fontSize: '1.8em',
    fontWeight: 'bold',
    textDecoration: 'none',
    color: 'white',
    cursor: 'pointer',
};

const navStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
};

const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1em',
    padding: '5px 10px',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
};

const buttonStyle = {
    padding: '8px 15px',
    backgroundColor: '#6AA84F',  
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    
};


const Header = () => {
    const navigate = useNavigate();
    const { user, isLoggedIn, logout, isAdmin } = useAuth();
    const { cartItems } = useCart();
    
     const cartItemCount = isLoggedIn && cartItems 
        ? cartItems.reduce((total, item) => total + item.quantity, 0)
        : 0;

    const handleLogout = () => {
        logout();
        navigate('/');  
    };

     const userEmail = user?.email || 'Օգտատեր';
 
    return (
        <header style={headerStyle}>
            <div onClick={() => navigate('/')} style={logoStyle}>
              Bookshop
            </div>
            
            <nav style={navStyle}>
                <Link to="/" style={linkStyle}>Գլխավոր</Link>
                
                 {isLoggedIn && (
                    <Link to="/cart" style={linkStyle}>
                        🧺 Զամբյուղ ({cartItemCount})
                    </Link>
                )}
                
                 {isLoggedIn && isAdmin && (  
                    <Link to="/admin" style={linkStyle}>
                        ⚙️ Ադմին Դաշտ
                    </Link>
                )}
                
                {isLoggedIn ? (
                    <button onClick={handleLogout} style={buttonStyle}>
                        Ելք 
                    </button>
                ) : (
                    <Link to="/auth" style={buttonStyle}>
                        Մուտք/Գրանցում
                    </Link>
                )}
            </nav>
        </header>
    );
};

export default Header;