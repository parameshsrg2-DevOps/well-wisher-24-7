import React from 'react';

const SideMenu: React.FC = () => {
  return (
    <nav className="bg-white shadow-md sticky top-20 h-screen max-w-sm">
      <ul className="p-6 space-y-4">
        <li>
          <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            <span className="text-primary">Home</span>
          </a>
        </li>
        <li>
          <a href="/about" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            <span className="text-primary">About</span>
          </a>
        </li>
        <li>
          <a href="/services" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            <span className="text-primary">Services</span>
          </a>
        </li>
        <li>
          <a href="/pricing" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            <span className="text-primary">Pricing</span>
          </a>
        </li>
        <li>
          <a href="/sectors" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            <span className="text-primary">Sectors</span>
          </a>
        </li>
        <li>
          <a href="/contact" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            <span className="text-primary">Contact</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default SideMenu;