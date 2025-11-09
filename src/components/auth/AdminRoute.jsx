// // src/components/auth/AdminRoute.jsx
// import { Navigate } from 'react-router-dom';
// import { getUser } from '../../services/auth'; // ← 3 մակարդակ վերև

// export default function AdminRoute({ children }) {
//   const user = getUser();
//   if (!user) return <Navigate to="/auth" />;
//   if (user.user_type !== 'admin') return <Navigate to="/" />;
//   return children;
// }

import { Navigate } from 'react-router-dom';
import { getUser } from '../../services/auth';

export default function AdminRoute({ children }) {
  const user = getUser();

  if (!user) return <Navigate to="/auth" />;
  if (user.user_type !== 'admin') return <Navigate to="/" />;

  return children;
}