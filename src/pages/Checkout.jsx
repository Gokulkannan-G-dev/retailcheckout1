import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../App';
import { ArrowLeft, CreditCard, Banknote, SmartphoneNfc } from 'lucide-react';

export default function Checkout() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const [method, setMethod] = useState('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.08;

  const handlePay = () => {
    if (!method) return;
    // Mock processing timeout
    setTimeout(() => {
      navigate('/receipt');
    }, 1000);
  };

  return (
    <div className="page-transition">
      <div className="header glass">
        <button className="btn-icon" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} color="var(--text-main)" />
        </button>
        <h1 style={{ fontSize: '1.25rem' }}>Payment</h1>
        <div style={{ width: 24 }} />
      </div>

      <div style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, textAlign: 'center', marginBottom: '2rem' }}>
          ${total.toFixed(2)}
        </h2>

        <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Select Payment Method</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[ 
            { id: 'upi', name: 'UPI / Mobile Wallet', icon: <SmartphoneNfc /> },
            { id: 'card', name: 'Credit or Debit Card', icon: <CreditCard /> },
            { id: 'cash', name: 'Pay at Counter (Cash)', icon: <Banknote /> }
          ].map(opt => (
            <div 
              key={opt.id} 
              className="card" 
              style={{ 
                display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer',
                border: method === opt.id ? '2px solid var(--primary)' : '1px solid transparent'
              }}
              onClick={() => setMethod(opt.id)}
            >
              <div style={{ color: method === opt.id ? 'var(--primary)' : 'var(--text-muted)' }}>
                {opt.icon}
              </div>
              <p style={{ fontWeight: 500 }}>{opt.name}</p>
            </div>
          ))}
        </div>

        <button 
          className="btn btn-primary" 
          style={{ width: '100%', marginTop: '3rem', opacity: method ? 1 : 0.5 }} 
          disabled={!method}
          onClick={handlePay}
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
