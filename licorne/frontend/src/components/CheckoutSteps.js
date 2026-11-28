import { Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const steps = [
  ['Sign In', '/login'],
  ['Shipping', '/shipping'],
  ['Payment', '/payment'],
  ['Place Order', '/placeorder'],
];

const CheckoutSteps = (props) => (
  <Nav className='justify-content-center mb-4'>
    {steps.map(([label, to], i) => (
      <Nav.Item key={label}>
        {props[`step${i + 1}`] ? (
          <LinkContainer to={to}><Nav.Link>{label}</Nav.Link></LinkContainer>
        ) : (
          <Nav.Link disabled>{label}</Nav.Link>
        )}
      </Nav.Item>
    ))}
  </Nav>
);

export default CheckoutSteps;
