// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext.jsx'; 
// import { useCart } from '../../context/CartContext.jsx';  
// const ProtectedRoute = ({ children }) => {
//     const { isLoggedIn } = useAuth();
//     const { setMessage } = useCart();  

//     if (!isLoggedIn) {
//          setMessage({ 
//             type: 'error', 
//             text: 'Այս էջը դիտելու համար անհրաժեշտ է մուտք գործել կամ գրանցվել։' 
//         });
        
         
//         return <Navigate to="/auth" replace />; 
//     }

//      return children; 
// };

// export default ProtectedRoute;
import { Navigate } from 'react-router-dom';
import { getUser } from '../../services/auth';

export default function ProtectedRoute({ children }) {
  const user = getUser();
  return user ? children : <Navigate to="/auth" />;
}