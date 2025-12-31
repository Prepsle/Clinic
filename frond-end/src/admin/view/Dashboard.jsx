import React, { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  HomeOutlined,
  UserOutlined,
  SnippetsOutlined,
  ApartmentOutlined,
  MedicineBoxOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme } from 'antd';
import Menumode from '../../components/header/menumode';

const { Header, Sider, Content } = Layout;
const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const [selectedKey,setSelectedKey] = useState('1');
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (
    <Layout>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div
            className="demo-logo-vertical"
            style={{
            height: 60,
            margin: 10,
            borderRadius: 8,
            }}
        >
            <h1 style={{ color: 'white', textAlign: 'center', lineHeight: '60px', margin: 0 }}>
              <PlusOutlined />
            </h1>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          selectedKeys={[selectedKey]}
            onClick={(e) => {
                setSelectedKey(e.key);
                if (e.key === '1') navigate('/admin');
                else if (e.key === '2') navigate('/admin/nhanvien');
                else if (e.key === '3') navigate('/admin/medicines');
                else if (e.key === '4') navigate('/admin/services');
                else navigate("/admin/hoadon")
            }}
          items={[
            {
              key: '1',
              icon: <HomeOutlined />,
              label: 'Trang chủ',
            },
            {
              key: '2',
              icon: <UserOutlined />,
              label: 'Quản lý nhân viên',
            },
            {
              key: '3',
              icon: <MedicineBoxOutlined />,
              label: 'Quản lý thuốc',
            },
            {
              key: '4',
              icon: <ApartmentOutlined />,
              label: 'Quản lý dịch vụ',
            },
            /* {
              key: '5',
              icon: <SnippetsOutlined />,
              label: 'Quản lý hóa đơn',
            }, */
          ]}
        />
      </Sider>
        <Layout>
            <Header
              style={{
                padding: "0 20px",
                background: "#fff",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Button
                  type="text"
                  icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                  onClick={() => setCollapsed(!collapsed)}
                  style={{
                  fontSize: '16px',
                  width: 64,
                  height: 64,
                  }}
              />
              <div className="cursor-pointer justify-end flex flex-1 flex-row items-center">
                <Menumode />
              </div>
            </Header>
            <Content
            style={{
                margin: 0,
                padding: 24,
                minHeight: 'calc(100vh - 64px)',
                background: colorBgContainer,
                borderRadius: borderRadiusLG,
            }}
            >
            <Outlet />
            </Content>
        </Layout>
    </Layout>
  );
};
export default Dashboard;