import React, { useState, useCallback } from 'react';
import SearchBar from '../shared/SearchBar';
import PopcornList from '../../features/inventory/PopcornList';
import Cart from '../../features/cart/Cart';
import CheckoutModal from '../checkout/CheckoutModal';
import InventoryFlow from '../../features/inventory/InventoryFlow';
import { Popcorn } from 'lucide-react';

const AppShell = () => {
  // Requirement: Demonstrate lifting state up (searchQuery is held in parent and passed down)
  const [searchQuery, setSearchQuery] = useState('');
  
  // Requirement: Local UI state for modal
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const handleCheckoutClick = useCallback(() => {
    setIsCheckoutModalOpen(true);
  }, []);

  const handleModalClose = useCallback(() => {
    setIsCheckoutModalOpen(false);
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <Popcorn color="var(--primary)" size={32} />
          <span>Palomitas Premium</span>
        </div>
        {/* Pass lifted state to child component */}
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </header>

      <main className="main-content">
        <section className="inventory-section">
          {/* Pass lifted state to another child component */}
          <PopcornList searchQuery={searchQuery} />

          <div style={{ marginTop: '3rem', marginBottom: '1rem' }}>
            <h2>Mapa de Sabores (React Flow)</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Explora nuestros sabores de forma interactiva.</p>
          </div>
          <InventoryFlow />
        </section>
        
        <aside className="cart-section">
          <Cart onCheckoutClick={handleCheckoutClick} />
        </aside>
      </main>

      <CheckoutModal 
        isOpen={isCheckoutModalOpen} 
        onClose={handleModalClose} 
      />
    </div>
  );
};

export default AppShell;
