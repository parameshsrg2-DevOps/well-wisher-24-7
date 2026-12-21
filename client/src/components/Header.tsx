import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-primary text-white py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold">Well Wisher 24/7</span>
        </div>

        <nav>
          <ul className="flex gap-8">
            <li>
              <a href="/" className="hover:text-accent transition-colors">Home</a>
            </li>
            <li>
              <a href="/about" className="hover:text-accent transition-colors">About</a>
            </li>
            <li>
              <a href="/services" className="hover:text-accent transition-colors">Services</a>
            </li>
            <li>
              <a href="/pricing" className="hover:text-accent transition-colors">Pricing</a>
            </li>
            <li>
              <a href="/sectors" className="hover:text-accent transition-colors">Sectors</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-accent transition-colors">Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;