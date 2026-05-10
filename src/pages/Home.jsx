import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../App';
import { ShoppingCart, ScanLine, Search } from 'lucide-react';

const mockProducts = [
  { id: 1, name: 'Premium Wireless Headphones', price: 199.99, desc: 'Noise cancelling, 40h battery' },
  { id: 2, name: 'Smart Fitness Watch', price: 149.50, desc: 'Heart rate, GPS, water resistant' },
  { id: 3, name: 'Organic Coffee Beans', price: 24.99, desc: '1kg, dark roast, fair trade' },
];

export default function Home() {
  const { cart, addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="page-transition" style={{ paddingBottom: '80px' }}>
      <div className="header glass">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Retail<span style={{ color: 'var(--primary)' }}>Cout</span></h1>
        <button className="btn-icon" onClick={() => navigate('/cart')} style={{ position: 'relative' }}>
          <ShoppingCart size={24} color="var(--text-main)" />
          {cartItemCount > 0 && (
            <span style={{
              position: 'absolute', top: -5, right: -5, 
              background: 'var(--secondary)', color: 'white',
              borderRadius: '50%', width: 20, height: 20,
              fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {cartItemCount}
            </span>
          )}
        </button>
      </div>

      <div style={{ padding: '1rem 1.5rem' }}>
        <div className="input-group" style={{ marginBottom: '1.5rem' }}>
          <Search className="input-icon" size={20} />
          <input type="text" placeholder="Search products..." />
        </div>

        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          borderRadius: 'var(--radius-lg)', padding: '1.5rem',
          color: 'white', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Scan & Pay!</h2>
            <p style={{ opacity: 0.9, fontSize: '0.875rem' }}>Skip the queue effortlessly.</p>
          </div>
          <button className="btn-icon glass" style={{ width: '48px', height: '48px' }}>
            <ScanLine size={24} color="white" />
          </button>
        </div>

        <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>Trending Now</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mockProducts.map(product => (
            <div key={product.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>{product.name}</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{product.desc}</p>
                <p style={{ marginTop: '0.5rem', fontWeight: 700, color: 'var(--primary)' }}>${product.price.toFixed(2)}</p>
              </div>
              <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={() => addToCart(product)}>
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
