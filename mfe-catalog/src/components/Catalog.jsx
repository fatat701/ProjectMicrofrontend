import React from 'react';
import eventBus from 'shared/eventBus';
import './Catalog.css';

const PRODUCTS = [
  { id: 1, name: 'Epee Laser', price: 2500 },
  { id: 2, name: 'Bouclier Plasma', price: 1800 },
  { id: 3, name: 'Potion de Vie', price: 500 },
  { id: 4, name: 'Bottes de Vitesse', price: 1200 },
  { id: 5, name: 'Casque Holographique', price: 3200 },
  { id: 6, name: 'Gants de Force', price: 950 },
];

function ProductCard({ product }) {
  const handleAdd = () => {
    eventBus.emit('catalog:add', {
      id: product.id,
      name: product.name,
      price: product.price,
    });
  };

  return (
    <div className="product-card">
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <span className="product-price">{product.price} coins</span>
      </div>
      <button className="add-button" onClick={handleAdd}>
        Ajouter
      </button>
    </div>
  );
}

function Catalog() {
  return (
    <div className="catalog">
      <div className="catalog-header">
        <h2>Boutique</h2>
        <span className="mfe-badge">MFE</span>
      </div>

      <div className="products-grid">
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="catalog-hint">
        <p>Cliquez sur "Ajouter" pour envoyer un evenement via l'EventBus !</p>
      </div>
    </div>
  );
}

export default Catalog;
