import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Form, Input, Button, message } from 'antd';
import { authAPI } from '../api/auth';
import { setConfigKey } from '../redux/slices/authSlice';
import '../styles/Configuration.css';

const { TextArea } = Input;

const Configuration = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);

    try {
      await authAPI.verifyConfig(values.configKey);
      dispatch(setConfigKey());
      message.success('Configuration key verified successfully!');
      navigate('/dashboard');
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Verification failed';
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="config-container">
      <div className="config-left">
        {/* Gray placeholder area for illustration */}
      </div>
      
      <div className="config-right">
        <div className="config-content">
          <div className="logo">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M20 5L5 12.5V20C5 28.75 11.25 36.5 20 40C28.75 36.5 35 28.75 35 20V12.5L20 5Z" fill="#6B1B9A"/>
            </svg>
            <span className="logo-text">Stackguard</span>
          </div>

          <div className="config-header">
            <h1>Verify your public key</h1>
            <p>To get started provide your public key for verification</p>
          </div>

          <Form
            form={form}
            name="configuration"
            onFinish={onFinish}
            layout="vertical"
            requiredMark={false}
          >
            <Form.Item
              name="configKey"
              rules={[
                { required: true, message: 'Please enter your public key' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    if (value.length < 100) {
                      return Promise.reject(new Error('Key must be at least 100 characters'));
                    }
                    if (value.length > 1000) {
                      return Promise.reject(new Error('Key must not exceed 1000 characters'));
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <TextArea
                placeholder="Enter your public key"
                rows={6}
                showCount
                maxLength={1000}
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                block
                className="verify-btn"
              >
                Verify
              </Button>
            </Form.Item>

            <div className="config-footer">
              <p>Don't have a public key? Contact your adminstrator</p>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Configuration;