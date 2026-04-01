import React from 'react';

function Home({ setPage }) {
  return (
    <div className="page">
      <h1>Welcome to V Shop</h1>
      <p>Your one-stop shop for everything you need.</p>
      <button onClick={() => setPage('Products')}>Browse Products</button>
    </div>
  );
}

export default Home;