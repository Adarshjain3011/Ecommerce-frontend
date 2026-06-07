import React from 'react';

const Footer: React.FC = () => (
  <footer className="bg-white border-t border-gray-200 text-gray-600 py-4 px-6 text-center mt-auto">
    <span>&copy; {new Date().getFullYear()} Payrise. All rights reserved.</span>
  </footer>
);

export default Footer;
