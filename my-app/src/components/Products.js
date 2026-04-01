import React, { useState } from 'react';

const items = [
  { id: 1, name: 'Headphones', price: '$89',  emoji: '🎧' },
  { id: 2, name: 'Sneakers',   price: '$65',  emoji: '👟' },
  { id: 3, name: 'Backpack',   price: '$55',  emoji: '🎒' },
  { id: 4, name: 'Smartwatch', price: '$199', emoji: '⌚' },
  { id: 5, name: 'Sunglasses', price: '$40',  emoji: '🕶️' },
  { id: 6, name: 'Jacket',     price: '$150', emoji: '🧥' },
];

function Products() {
  const [cart, setCart] = useState([]);
  const add = (name) => setCart(c => [...c, name]);

  return (
    <div className="page">
      <h2>Products</h2>
      {cart.length > 0 && (
        <p className="cart-msg">🛒 Added: {cart.join(', ')}</p>
      )}
      <div className="grid">
        {items.map(item => (
          <div className="card" key={item.id}>
            <div className="emoji">{item.emoji}</div>
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button onClick={() => add(item.name)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
