import React from 'react';
import { Dropdown, Space, message } from 'antd';
import { DownOutlined, UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../store/UserStore';

const App = () => {
  const user = useUserStore((state) => state.user);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');

    message.success('Đăng xuất thành công!');
    navigate('/');
  };

  const items = [
    {
      label: (
        <a target="_blank" rel="noopener noreferrer">
          {user?.users_name}
        </a>
      ),
      key: '0',
    },
    {
      label: (
        <a href="https://www.aliyun.com" target="_blank" rel="noopener noreferrer">
          Đổi mật khẩu
        </a>
      ),
      key: '1',
    },
    {
      type: 'divider',
    },
    {
      label: (
        <span onClick={handleLogout} style={{ cursor: 'pointer', color: 'red' }}>
          <LogoutOutlined /> Đăng xuất
        </span>
      ),
      key: '3',
    },
  ];

  return (
    <Dropdown menu={{ items }} trigger={['click']}>
      <a onClick={e => e.preventDefault()}>
        <Space>
          <UserOutlined style={{ fontSize: '20px' }} />
          <DownOutlined />
        </Space>
      </a>
    </Dropdown>
  );
};

export default App;
