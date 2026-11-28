import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import CheckoutSteps from '../components/CheckoutSteps';
import { saveShippingAddress } from '../slices/cartSlice';

const ShippingScreen = () => {
  const { shippingAddress } = useSelector((state) => state.cart);
  const [address, setAddress] = useState(shippingAddress?.address || '');
  const [city, setCity] = useState(shippingAddress?.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
  const [country, setCountry] = useState(shippingAddress?.country || '');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    navigate('/payment');
  };

  const field = (id, label, value, set) => (
    <Form.Group controlId={id} className='my-2'>
      <Form.Label>{label}</Form.Label>
      <Form.Control type='text' placeholder={`Enter ${label.toLowerCase()}`} value={value} required onChange={(e) => set(e.target.value)} />
    </Form.Group>
  );

  return (
    <FormContainer>
      <CheckoutSteps step1 step2 />
      <h1>Shipping</h1>
      <Form onSubmit={submitHandler}>
        {field('address', 'Address', address, setAddress)}
        {field('city', 'City', city, setCity)}
        {field('postalCode', 'Postal Code', postalCode, setPostalCode)}
        {field('country', 'Country', country, setCountry)}
        <Button type='submit' variant='primary' className='my-2'>Continue</Button>
      </Form>
    </FormContainer>
  );
};

export default ShippingScreen;
