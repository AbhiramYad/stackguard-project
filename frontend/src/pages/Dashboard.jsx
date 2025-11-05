import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import { logout } from '../redux/slices/authSlice';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/signin');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M20 5L5 12.5V20C5 28.75 11.25 36.5 20 40C28.75 36.5 35 28.75 35 20V12.5L20 5Z" fill="#6B1B9A"/>
          </svg>
          <span className="logo-text">Stackguard</span>
        </div>
        <Button onClick={handleLogout} type="default">
          Logout
        </Button>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <h1>Hello user,</h1>
          <p>How are you doing today?</p>
          
          {user && (
            <div className="user-info">
              <p><strong>Name:</strong> {user.first_name} {user.last_name}</p>
              <p><strong>Email:</strong> {user.email}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;