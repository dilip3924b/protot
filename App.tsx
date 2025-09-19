import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { User } from './types';

const backgroundImages = [
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2071&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1605346436329-915cf3b3b4f3?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop'
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    if (currentUser) return; // Stop slideshow when logged in
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 3000);

    return () => clearInterval(intervalId);
  }, [currentUser]);
  
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleShowLogin = () => {
    setShowLogin(true);
  };

  const handleCloseLogin = () => {
    setShowLogin(false);
  };

  if (currentUser) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header isLoggedIn={true} onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />
        <Dashboard user={currentUser} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-white">
      {/* Background Slideshow */}
      {backgroundImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundImage: `url('${image}')` }}
        />
      ))}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-purple-900 bg-opacity-60 backdrop-brightness-75"></div>
      
      {/* Content Wrapper */}
      <div className="relative z-10">
        <div className={`flex flex-col min-h-screen transition-all duration-300 ${showLogin ? 'filter blur-sm' : ''}`}>
          <Header isLoggedIn={false} onShowLogin={handleShowLogin} />
          <main className="flex-grow container mx-auto flex flex-col items-center justify-center px-4 py-8">
            <div className="flex-grow flex flex-col items-center justify-center text-center">
              <Hero onGetStartedClick={handleShowLogin} />
            </div>
            <Features />
          </main>
        </div>
        {showLogin && (
          <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/30" aria-modal="true" role="dialog">
              <Login onLoginSuccess={handleLoginSuccess} onClose={handleCloseLogin} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
