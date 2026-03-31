import React from 'react';
import './App.css';
import FaqPage from './pages/FaqPage';

function App() {
  const path = window.location.pathname.toLowerCase();
  const isFaqPage = path === '/faq' || path === '/faq/';

  return (
    <div className="app-shell">
      <a href="https://hackclub.com" target="_blank" rel="noreferrer">
        <img
          className="site-flag"
          src={`${process.env.PUBLIC_URL}/assset/flag-orpheus-left.svg`}
          alt="Orpheus flag"
        />
      </a>

      <main className="content">
        <nav className="site-nav">
          <a href="/">Home</a>
          <a href="/faq">FAQ</a>
        </nav>

        {isFaqPage ? (
          <FaqPage />
        ) : (
          <>
            <h1>Hackanomous</h1>
            <p>a wonderful ysws!</p>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
