import axios from 'axios';

function Checkout() {
  const handlePayment = async () => {
    const response = await axios.post('http://localhost:5000/api/payment/init', {
      amount: 100,
      customer: {
        name: 'Nasir Islam',
        email: 'test@mail.com',
        phone: '01700000000'
      }
    });

    window.location.href = response.data.gatewayUrl;
  };

  return (
    <div>
      <h2>Checkout Page</h2>
      <button onClick={handlePayment}>Pay with SSLCommerz</button>
    </div>
  );
}

export default Checkout;
