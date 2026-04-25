import React, { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchInventory } from './inventorySlice';
import { addToCart } from '../cart/cartSlice';
import { Plus } from 'lucide-react';
import { toast } from 'react-toastify';

const PopcornList = ({ searchQuery }) => {
  const dispatch = useDispatch();
  const inventory = useSelector((state) => state.inventory.items);
  const status = useSelector((state) => state.inventory.status);

  // Requirement: use useEffect to react to state changes (component mount)
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchInventory());
    }
  }, [status, dispatch]);

  // Filter based on lifted state (searchQuery), using useMemo for performance
  const filteredInventory = useMemo(() => {
    return inventory.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [inventory, searchQuery]);

  if (status === 'loading') {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Haciendo palomitas... 🍿 (Cargando)</div>;
  }

  return (
    <div className="popcorn-grid">
      {filteredInventory.length > 0 ? (
        filteredInventory.map((product) => (
          <article key={product.id} className="glass popcorn-card">
            <div className="popcorn-image-placeholder">
              {product.imageEmoji}
            </div>
            <div className="popcorn-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="popcorn-price">${product.price.toFixed(2)}</div>
            </div>
            {/* Dispatch action to Cart slice */}
            <button 
              className="btn-add"
              onClick={() => {
                dispatch(addToCart(product));
                toast.success(`¡${product.name} añadido al carrito!`);
              }}
            >
              <Plus size={18} /> Añadir al Carrito
            </button>
          </article>
        ))
      ) : (
        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}>
          No se encontraron sabores de palomitas para "{searchQuery}".
        </div>
      )}
    </div>
  );
};

export default PopcornList;
