import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Packages from './pages/Packages';
import Contact from './pages/Contact';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-accent/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-display text-secondary">
              TMR <span className="text-primary">Banquets</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link
                to="/"
                className={`font-sans tracking-wide text-sm font-medium transition-colors ${
                  location.pathname === '/' ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`font-sans tracking-wide text-sm font-medium transition-colors ${
                  location.pathname === '/about' ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                About
              </Link>
              <Link
                to="/events"
                className={`font-sans tracking-wide text-sm font-medium transition-colors ${
                  location.pathname.startsWith('/events') ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                Events
              </Link>
              <Link
                to="/gallery"
                className={`font-sans tracking-wide text-sm font-medium transition-colors ${
                  location.pathname === '/gallery' ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                Gallery
              </Link>
              <Link
                to="/packages"
                className={`font-sans tracking-wide text-sm font-medium transition-colors ${
                  location.pathname === '/packages' ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                Packages
              </Link>
              <Link
                to="/contact"
                className="px-6 py-2.5 bg-primary text-secondary font-sans tracking-wide text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-display mb-4">TMR <span className="text-primary">Banquets</span></h3>
              <p className="text-white/70 font-sans">Creating unforgettable celebrations with elegance and grace.</p>
            </div>
            <div>
              <h4 className="font-display text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-white/70 hover:text-primary font-sans transition-colors">Home</Link></li>
                <li><Link to="/about" className="text-white/70 hover:text-primary font-sans transition-colors">About</Link></li>
                <li><Link to="/gallery" className="text-white/70 hover:text-primary font-sans transition-colors">Gallery</Link></li>
                <li><Link to="/contact" className="text-white/70 hover:text-primary font-sans transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-lg mb-4">Events</h4>
              <ul className="space-y-2">
                <li><Link to="/events/weddings" className="text-white/70 hover:text-primary font-sans transition-colors">Weddings</Link></li>
                <li><Link to="/events/corporate" className="text-white/70 hover:text-primary font-sans transition-colors">Corporate</Link></li>
                <li><Link to="/events/private" className="text-white/70 hover:text-primary font-sans transition-colors">Private</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-lg mb-4">Contact</h4>
              <ul className="space-y-2 text-white/70 font-sans">
                <li>+91 74160 83848</li>
                <li>Hyderabad, Telangana</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-white/50 font-sans">
            © {new Date().getFullYear()} TMR Banquets. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:slug" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
