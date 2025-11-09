import React from 'react';

 const footerStyle = {
    backgroundColor: '#624545ff',  
    color: '#ccc',
    padding: '10px 20px',  
    textAlign: 'center',
    marginTop: 'auto',  
    fontSize: '0.8em',  
    borderTop: '1px solid #444',  
};

const linkStyle = {
    color: '#fff',
    textDecoration: 'none',
    margin: '0 10px',
    fontSize: '0.9em',
};

const Footer = () => {
    return (
        <footer style={footerStyle}>
             <p style={{ marginBottom: '5px' }}>
                &copy; {new Date().getFullYear()} React Bookshop. Բոլոր իրավունքները պաշտպանված են։
            </p>
            
             <div style={{ marginTop: '5px' }}>
                <a href="/about" style={linkStyle}>Մեր մասին</a>
                <a href="/contact" style={linkStyle}>Կապ</a>
                <a href="/privacy" style={linkStyle}>Գաղտնիություն</a>
            </div>
        </footer>
    );
};

export default Footer;