import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, requireConfigKey = false }) => {
  const { isAuthenticated, hasConfigKey } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  if (requireConfigKey && !hasConfigKey) {
    return <Navigate to="/configuration" replace />;
  }

  return children;
};

export default ProtectedRoute;