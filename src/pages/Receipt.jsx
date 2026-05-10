import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../App';
import { CheckCircle2, Download } from 'lucide-react';

export default function Receipt() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.08;

  useEffect(() => {
    // Clear cart on component unmount
    return () => clearCart();
  }, [clearCart]);

  return (
    <div className="page-transition" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <CheckCircle2 size={64} color="var(--success)" style={{ marginBottom: '1.5rem', animation: 'fadeIn 0.5s ease-out' }} />
      <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Payment Successful!</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Receipt #RC-{Math.floor(Math.random()*100000)}</p>

      <div className="card" style={{ width: '100%', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
            <span>{item.quantity}x {item.name}</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div style={{ borderTop: '1px dashed var(--text-muted)', margin: '1rem 0' }}></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
          <span>Total Paid</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
        <button className="btn btn-outline" style={{ flex: 1 }}>
          <Download size={20} /> Save
        </button>
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => navigate('/')}>
          Done
        </button>
      </div>
    </div>
  );
}
