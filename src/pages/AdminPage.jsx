// // src/pages/AdminPage.jsx
// import { useState, useEffect } from 'react';
// import { getUser, logout } from '../services/auth';
// import { useNavigate } from 'react-router-dom';

// export default function AdminPage() {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const currentUser = getUser();
//     if (!currentUser) {
//       navigate('/auth');
//     } else {
//       setUser(currentUser);
//     }
//   }, [navigate]);

//   const handleLogout = () => {
//     logout();
//     navigate('/auth');
//   };

//   if (!user) {
//     return <div>Բեռնվում է...</div>;
//   }

//   return (
//     <div style={{
//       padding: '40px',
//       fontFamily: 'Arial, sans-serif',
//       maxWidth: '800px',
//       margin: '0 auto',
//       backgroundColor: '#f9f9f9',
//       borderRadius: '12px',
//       boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
//     }}>
//       <h1 style={{ color: '#2c3e50', textAlign: 'center' }}>
//         ԱԴՄԻՆԻ ՎԱՀԱՆԱԿ
//       </h1>

//       <div style={{
//         backgroundColor: '#fff',
//         padding: '20px',
//         borderRadius: '8px',
//         marginBottom: '20px',
//         boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
//       }}>
//         <p><strong>Բարի գալուստ,</strong> {user.email} </p>
//         <p><strong>Դեր:</strong> <span style={{ color: '#27ae60', fontWeight: 'bold' }}>ԱԴՄԻՆ</span></p>
//         <p><strong>User ID:</strong> {user.user_id}</p>
//       </div>

//       <div style={{ textAlign: 'center', marginTop: '30px' }}>
//         <button
//           onClick={handleLogout}
//           style={{
//             padding: '12px 30px',
//             fontSize: '16px',
//             backgroundColor: '#e74c3c',
//             color: 'white',
//             border: 'none',
//             borderRadius: '6px',
//             cursor: 'pointer',
//             transition: '0.3s'
//           }}
//           onMouseOver={(e) => e.target.style.backgroundColor = '#c0392b'}
//           onMouseOut={(e) => e.target.style.backgroundColor = '#e74c3c'}
//         >
//           ԵԼՔ
//         </button>
//       </div>

//       <div style={{
//         marginTop: '40px',
//         padding: '20px',
//         backgroundColor: '#ecf0f1',
//         borderRadius: '8px',
//         textAlign: 'center',
//         color: '#7f8c8d'
//       }}>
//         <p>Դու կարող ես ավելացնել գրքեր, խմբագրել, ջնջել...</p>
//         <p>Հաջողություն, իմ հերոս!</p>
//       </div>
//     </div>
//   );
// }

import { getUser, logout } from '../services/auth';
import { useNavigate } from 'react-router-dom';

export default function AdminPage() {
  const user = getUser();
  const navigate = useNavigate();

  return (
    <div style={{ padding: '40px' }}>
      <h1>ԱԴՄԻՆԻ ՎԱՀԱՆԱԿ</h1>
      <p>Բարի գալուստ, <strong>{user?.email}</strong></p>
      <button onClick={() => { logout(); navigate('/auth'); }}>
        Ելք
      </button>
      <br /><br />
      <a href="/admin/dashboard">Գնալ Dashboard →</a>
    </div>
  );
}