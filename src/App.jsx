// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import { CartProvider } from './context/CartContext';

// // Pages
// import Home from './pages/Home';
// import BookDetails from './pages/BookDetails';
// import Cart from './pages/Cart';
// import Checkout from './pages/Checkout';
// import AdminDashboard from './pages/AdminDashboard';
// import AuthPage from './pages/AuthPage';
// //import OrdersHistory from './pages/OrdersHistory';
// import NotFound from './pages/NotFound';

// // Layout & Routes
// import Header from './components/layout/Header';
// import Footer from './components/layout/Footer';
// //import ProtectedRoute from './components/auth/ProtectedRoute';
// import AdminRoute from './components/auth/AdminRoute';
// import AdminPage from './pages/AdminPage';

// function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <CartProvider>
//           <div className="app">
//             <Header />
//             <main style={{ minHeight: '80vh', padding: '20px 0' }}>
//               <Routes>
//                 {/* Հիմնական */}
//                 <Route path="/" element={<Home />} />
//                 <Route path="/book/:id" element={<BookDetails />} />
//                 <Route path="/cart" element={<Cart />} />
//                 <Route path="/checkout" element={<Checkout />} />
 
//                  <Route path="/auth" element={<AuthPage />} />

//                  <Route
//                   path="/admin"
//                   element={
//                     <AdminRoute>
//                       <AdminPage />
//                     </AdminRoute>
//                   }
//                 />

//                 {/* 404 */}
//                 <Route path="*" element={<NotFound />} />
//               </Routes>
//             </main>
//             <Footer />
//           </div>
//         </CartProvider>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from 'react-router-dom';
//import Navbar from './components/layout/Navbar'; // եթե ունես
import Home from './pages/Home';
import BookDetails from './pages/BookDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderHistory from './pages/OrderHistory';
import AuthPage from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminPage from './pages/AdminPage';
import NotFound from './pages/NotFound';
import AdminRoute from './components/auth/AdminRoute';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      {/* <Navbar /> */} {/* եթե ունես */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
        <Route path="/auth" element={<AuthPage />} />

        {/* Admin routes */}
        <Route path="/admin" element={
          <AdminRoute>
            <AdminPage />
          </AdminRoute>
        } />
        <Route path="/admin/dashboard" element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;