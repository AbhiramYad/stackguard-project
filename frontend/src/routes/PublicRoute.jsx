import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PublicRoute = ({ children }) => {
  const { isAuthenticated, hasConfigKey } = useSelector((state) => state.auth);

  if (isAuthenticated) {
    if (hasConfigKey) {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/configuration" replace />;
  }

  return children;
};

export default PublicRoute;