import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { clearCart } from '../../features/cart/cartSlice';
import { X } from 'lucide-react';
import { toast } from 'react-toastify';

const CheckoutModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  
  // Requirement: Use local React state for UI-specific concerns (form inputs)
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    card: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call for checkout
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      dispatch(clearCart());
      toast.success('¡Pedido completado con éxito!');
      

      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', address: '', card: '' });
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'active' : ''}`}>
      <div className="glass modal-content">
        <div className="modal-header">
          <h2>{isSuccess ? '¡Éxito!' : 'Completar Pedido'}</h2>
          {!isSuccess && (
            <button className="btn-close" onClick={onClose}>
              <X size={24} />
            </button>
          )}
        </div>
        
        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '2rem 0', animation: 'fadeIn 0.5s ease' }}>
            <div 
              style={{ 
                fontSize: '5rem', 
                marginBottom: '1rem',
                animation: 'bounceIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
            >
              🎉🍿
            </div>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>¡Tus palomitas están en camino!</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '1.1rem' }}>
              Gracias por tu compra.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre Completo</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                value={formData.name}
                onChange={handleChange}
                placeholder="Juan Pérez"
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">Dirección de Envío</label>
              <input 
                type="text" 
                id="address" 
                name="address" 
                required 
                value={formData.address}
                onChange={handleChange}
                placeholder="Calle de las Palomitas 123"
              />
            </div>
            <div className="form-group">
              <label htmlFor="card">Detalles de la Tarjeta</label>
              <input 
                type="text" 
                id="card" 
                name="card" 
                required 
                value={formData.card}
                onChange={handleChange}
                placeholder="XXXX XXXX XXXX XXXX"
              />
            </div>
            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>Cancelar</button>
              <button type="submit" className="btn-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Procesando...' : 'Pagar Ahora'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
