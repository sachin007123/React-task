import React, { useState } from 'react';
import './App.css';
import Navbar   from './components/Navbar';
import Home     from './components/Home';
import Products from './components/Products';
import About    from './components';
import Contact  from './components/Contact';

export default function App() {
  const [page, setPage] = useState('Home');

  const renderPage = () => {
    if (page === 'Home')     return <Home setPage={setPage} />;
    if (page === 'Products') return <Products />;
    if (page === 'About')    return <About />;
    if (page === 'Contact')  return <Contact />;
  };

  return (
    <>
      <Navbar page={page} setPage={setPage} />
      <main>{renderPage()}</main>
      <footer>© 2026 V Shop — IS</footer>
    </>
  );
}