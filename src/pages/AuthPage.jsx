// // src/pages/AuthPage.jsx
// import { useState } from 'react';
// import { login } from '../services/auth';
// import { useNavigate } from 'react-router-dom';

// export default function AuthPage() {
//   const [email, setEmail] = useState('admin@bookshop.com');
//   const [password, setPassword] = useState('password');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await login(email, password);
//       navigate('/admin');
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ padding: '20px' }}>
//       <h2>Մուտք</h2>
//       <input
//         type="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         placeholder="Email"
//         style={{ display: 'block', margin: '10px 0', padding: '8px' }}
//       />
//       <input
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         placeholder="Գաղտնաբառ"
//         style={{ display: 'block', margin: '10px 0', padding: '8px' }}
//       />
//       <button type="submit" style={{ padding: '10px 20px' }}>
//         Մուտք
//       </button>
//     </form>
//   );
// }

import { useState } from 'react';
import { login } from '../services/auth';
import { useNavigate } from 'react-router-dom';

export default function AuthPage() {
  const [email, setEmail] = useState('admin@bookshop.com');
  const [password, setPassword] = useState('password');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: '50px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Մուտք</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{ width: '100%', padding: '10px', margin: '10px 0' }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Գաղտնաբառ"
          style={{ width: '100%', padding: '10px', margin: '10px 0' }}
        />
        <button type="submit" style={{ width: '100%', padding: '12px', background: '#3498db', color: 'white' }}>
          Մուտք
        </button>
      </form>
    </div>
  );
}