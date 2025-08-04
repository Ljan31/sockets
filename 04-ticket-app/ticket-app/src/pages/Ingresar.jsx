import { useState } from 'react';
import { Button, Form, Input, InputNumber, Typography, Divider } from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { useNavigate, Navigate } from 'react-router-dom';
import { useHideMenu } from '../hooks/useHideMenu';
import { getUsuarioStorage } from '../helpers/getUsuarioStorage';

const { Title, Text } = Typography;

const layout = {
  labelCol: { span: 8,},
  wrapperCol: { span: 14,},
};
const tailLayout = {
  wrapperCol: {
    offset: 8, span: 14,
  },
};

export const Ingresar = () => {

  const navigate = useNavigate();
  const [usuario] = useState(getUsuarioStorage());

  useHideMenu(false);

  const onFinish = ({agente, escritorio}) => {
    // console.log('Success:', values);

    localStorage.setItem('agente', agente)
    localStorage.setItem('escritorio', escritorio)

    navigate('/escritorio');
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };
  
  if( usuario.agente && usuario.escritorio ){
    return <Navigate to={'/escritorio'}/>;
  }

  return (
    <>
      <Title level={2}>Ingresar</Title>
      <Text>Ingrese su nombre y numero de escritorio</Text>
      <Divider></Divider>
      <Form
        { ...layout }
        name='basic'
        initialValues={{remenber: true}}
        onFinish={ onFinish }
        onFinishFailed={ onFinishFailed }
      >
        <Form.Item
          label="Nombre del agente"
          name='agente'
          rules={[{ required: true, message: 'porfavor ingrese su nombre!!'}]}
        >
          <Input/>
        </Form.Item>
        
        <Form.Item
          label="Escritorio"
          name='escritorio'
          rules={[{ required: true, message: 'Ingrese el numero de escritorio'}]}
        >
          <InputNumber min={1} max={99}/>
        </Form.Item>
        {/* <Form.Item
          label="Password"
          name='password'
          rules={[{ required: true, message: 'Please input your password!!'}]}
        >
          <Input.Password/>
        </Form.Item> */}
        
        <Form.Item
          { ...tailLayout }
        >
          <Button 
            type='primary' 
            htmlType='submit'
            // shape='round'
          >
            <SaveOutlined/>
            Ingresar
          </Button>
        </Form.Item>


      </Form>
    </>
  )
}