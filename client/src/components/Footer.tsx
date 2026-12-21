import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-4">Well Wisher 24/7</h4>
            <p className="text-gray-300 text-sm">
              Professional pest control services for your home and business.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="/about" className="hover:underline">About Us</a></li>
              <li><a href="/services" className="hover:underline">Services</a></li>
              <li><a href="/pricing" className="hover:underline">Pricing</a></li>
              <li><a href="/sectors" className="hover:underline">Sectors</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="/services/termites">Termite Control</a></li>
              <li><a href="/services/cockroaches">Cockroach Control</a></li>
              <li><a href="/services/bedbugs">Bed Bug Control</a></li>
              <li><a href="/services/mosquito">Mosquito Control</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>📞 +91 9000186195</li>
              <li>✉️ contact@wellwisher247.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between align-center">
          <p className="text-gray-400 text-sm mb-2 md:mb-0">
            2027 Well Wisher 24/7. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Social links would go here */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;