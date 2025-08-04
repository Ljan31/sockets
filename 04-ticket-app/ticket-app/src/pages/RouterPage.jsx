import { useState, useContext } from 'react';
import { Button, Layout, Menu, theme } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate
} from 'react-router-dom';

import { Cola, CrearTicket, Escritorio, Ingresar } from './index';
const { Header, Sider, Content } = Layout;
import { UIContext } from '../context/UIContext';

export const RouterPage = () => {
 
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()

  const { ocultarMenu } = useContext(UIContext);
  return (
    

    <Router>
      <Layout style={{ height:'100vh' }}>
      {/* <Sider  trigger={null} collapsible collapsed={collapsed} */}
      <Sider collapsedWidth="0" breakpoint='md'
        hidden={ocultarMenu}
        >
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={[
            {
              key: '1',
              icon: <UserOutlined />,
              label: <Link to='/ingresar'>Ingresar</Link>,
            },
            {
              key: '2',
              icon: <VideoCameraOutlined />,
              label: <Link to='/cola'>Cola de tickets</Link>,
            },
            {
              key: '3',
              icon: <UploadOutlined />,
              label: <Link to='/crear'>Crear Tickets</Link>,
            },
          ]}
        />
      </Sider>
      <Layout className='site-layout'>
        {/* <Header
          style={{
            padding: 0,
            background: colorBgContainer,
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
        </Header> */}
        <Content
          className='site-layout-background'
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Routes>
            <Route path='/ingresar' element={ <Ingresar/> }/>
            <Route path='/cola' element={ <Cola/> }/>
            <Route path='/crear' element={ <CrearTicket/> }/>
            
            <Route path='/escritorio' element={ <Escritorio/> }/>
            <Route path='/*' element={<Navigate to={'/ingresar'}/>} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
    </Router>

  )
}