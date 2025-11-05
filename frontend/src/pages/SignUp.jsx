import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Form, Input, Button, message } from 'antd';
import { authAPI } from '../api/auth';
import { loginSuccess, setLoading, setError } from '../redux/slices/authSlice';
import '../styles/Auth.css';

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [loading, setLoadingState] = useState(false);

  const onFinish = async (values) => {
    setLoadingState(true);
    dispatch(setLoading(true));

    try {
      const response = await authAPI.signup(values);
      dispatch(loginSuccess(response));
      message.success('Account created successfully!');
      navigate('/configuration');
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Sign up failed';
      message.error(errorMessage);
      dispatch(setError(errorMessage));
    } finally {
      setLoadingState(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        {/* Gray placeholder area for illustration */}
      </div>
      
      <div className="auth-right">
        <div className="auth-content">
          <div className="logo">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M20 5L5 12.5V20C5 28.75 11.25 36.5 20 40C28.75 36.5 35 28.75 35 20V12.5L20 5Z" fill="#6B1B9A"/>
            </svg>
            <span className="logo-text">Stackguard</span>
          </div>

          <div className="auth-header">
            <h1>Welcome to Stackguard</h1>
            <p>Secure your codebase with advanced secret scanning security best practices</p>
          </div>

          <Form
            form={form}
            name="signup"
            onFinish={onFinish}
            layout="vertical"
            requiredMark={false}
          >
            <div className="form-row">
              <Form.Item
                name="firstName"
                rules={[{ required: true, message: 'Please enter your first name' }]}
                style={{ flex: 1, marginRight: '12px' }}
              >
                <Input placeholder="Enter first name" size="large" />
              </Form.Item>

              <Form.Item
                name="lastName"
                rules={[{ required: true, message: 'Please enter your last name' }]}
                style={{ flex: 1 }}
              >
                <Input placeholder="Enter last name" size="large" />
              </Form.Item>
            </div>

            <Form.Item
              name="email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' }
              ]}
            >
              <Input placeholder="Enter email ID" size="large" />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: 'Please enter your password' },
                { min: 6, message: 'Password must be at least 6 characters' }
              ]}
            >
              <Input.Password placeholder="Enter password" size="large" />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              rules={[
                { required: true, message: 'Please confirm your password' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Passwords do not match'));
                  },
                }),
              ]}
            >
              <Input.Password placeholder="Confirm password" size="large" />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                block
                className="submit-btn"
              >
                Create account
              </Button>
            </Form.Item>

            <div className="auth-footer">
              <p>
                By continuing, you agree to our <Link to="/terms">Terms of Service</Link> and{' '}
                <Link to="/privacy">Privacy Policy</Link>
              </p>
            </div>

            <div className="auth-switch">
              <p>
                Already have an account? <Link to="/signin">Sign in</Link>
              </p>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;