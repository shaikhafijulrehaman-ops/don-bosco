import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import MandatoryDisclosure from './components/MandatoryDisclosure';
import Contact from './components/Contact';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Synchronous light/dark theme configuration
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between transition-colors duration-300">
      
      {/* 1. Header Navigation Workspace */}
      <Header 
        currentTab={activeTab} 
        setCurrentTab={setActiveTab} 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* 2. Primary Router view block */}
      <main className="flex-grow pt-24 animate-fade-in">
        {activeTab === 'home' && (
          <Home setCurrentTab={setActiveTab} />
        )}
        {activeTab === 'about' && (
          <About />
        )}
        {activeTab === 'disclosure' && (
          <MandatoryDisclosure />
        )}
        {activeTab === 'contact' && (
          <Contact />
        )}
      </main>

      {/* 3. Global Footer block */}
      <Footer setCurrentTab={setActiveTab} />

    </div>
  );
}
