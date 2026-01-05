import { useState } from 'react';
import { Layers, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    if (!isHomePage) {
      window.location.href = `/#${sectionId}`;
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 pt-4 px-4">
      <div className="max-w-7xl mx-auto bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 backdrop-blur-md border border-brand-600/30 rounded-2xl shadow-lg shadow-black/20 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-gradient-to-br from-brand-600 to-brand-400 p-2 rounded-xl shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-all">
              <Layers className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Epoxy <span className="text-brand-600">Digital</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-semibold text-gray-300 hover:text-brand-400 transition-colors"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-sm font-semibold text-gray-300 hover:text-brand-400 transition-colors"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-sm font-semibold text-gray-300 hover:text-brand-400 transition-colors"
            >
              Packages
            </button>
            <Link
              to="/blog"
              className="text-sm font-semibold text-gray-300 hover:text-brand-400 transition-colors"
            >
              Blog
            </Link>
            <Link
              to="/about"
              className="text-sm font-semibold text-gray-300 hover:text-brand-400 transition-colors"
            >
              About
            </Link>
            <a href={isHomePage ? "#audit" : "/#audit"} className="bg-brand-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/30 transition-all">
              Get Free Audit
            </a>
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border border-brand-600/30 rounded-2xl shadow-lg shadow-black/20">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="block w-full text-left px-4 py-3 text-gray-300 font-medium hover:bg-gray-800 rounded-lg transition-colors"
              data-testid="link-mobile-process"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="block w-full text-left px-4 py-3 text-gray-300 font-medium hover:bg-gray-800 rounded-lg transition-colors"
              data-testid="link-mobile-work"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="block w-full text-left px-4 py-3 text-gray-300 font-medium hover:bg-gray-800 rounded-lg transition-colors"
              data-testid="link-mobile-packages"
            >
              Packages
            </button>
            <Link
              to="/blog"
              onClick={closeMobileMenu}
              className="block w-full text-left px-4 py-3 text-gray-300 font-medium hover:bg-gray-800 rounded-lg transition-colors"
              data-testid="link-mobile-blog"
            >
              Blog
            </Link>
            <Link
              to="/about"
              onClick={closeMobileMenu}
              className="block w-full text-left px-4 py-3 text-gray-300 font-medium hover:bg-gray-800 rounded-lg transition-colors"
              data-testid="link-mobile-about"
            >
              About
            </Link>
            <a
              href={isHomePage ? "#audit" : "/#audit"}
              onClick={closeMobileMenu}
              className="block w-full text-center bg-brand-600 text-white px-5 py-3 rounded-lg font-bold text-sm hover:bg-brand-500 transition-all mt-4"
              data-testid="link-mobile-audit"
            >
              Get Free Audit
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
