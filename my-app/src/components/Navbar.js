import React from 'react';

function Navbar({ page, setPage }) {
  const links = ['Home', 'Products', 'About', 'Contact'];
  return (
    <nav className="navbar">
      <div className="brand">🛍️ V Shop</div>
      <ul>
        {links.map(l => (
          <li
            key={l}
            className={page === l ? 'active' : ''}
            onClick={() => setPage(l)}
          >
            {l}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;