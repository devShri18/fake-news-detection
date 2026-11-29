import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Brain, Moon, Sun, Menu, X, BarChart2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Examples', path: '/examples' },
    { name: 'History', path: '/history' },
    { name: 'Performance', path: '/model-performance' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080D18]/90 backdrop-blur-md border-b border-[#263347]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Purple AI Brain Logo + Title */}
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 group-hover:border-purple-400/60 shadow-glow-purple transition-all duration-300">
              <Brain className="w-7 h-7 text-purple-400 group-hover:scale-105 transition-transform" />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-purple-200 transition-colors">
              Fake News Detector
            </span>
          </NavLink>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                    isActive
                      ? 'text-white'
                      : 'text-[#AAB5C5] hover:text-white hover:bg-[#141F30]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-gradient-to-r from-sky-400 to-purple-400 rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions: Theme Toggle + Get Started */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-full text-[#AAB5C5] hover:text-white hover:bg-[#141F30] border border-transparent hover:border-[#263347] transition-all"
            >
              {isDark ? <Moon className="w-5 h-5 text-sky-300" /> : <Sun className="w-5 h-5 text-amber-400" />}
            </button>

            {/* Get Started Button */}
            <button
              onClick={() => {
                navigate('/');
                const inputSection = document.getElementById('detection-section');
                if (inputSection) {
                  inputSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#6366F1] hover:brightness-110 active:scale-95 shadow-glow-cyan transition-all duration-200"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-[#AAB5C5] hover:bg-[#141F30]"
            >
              {isDark ? <Moon className="w-5 h-5 text-sky-300" /> : <Sun className="w-5 h-5 text-amber-400" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#AAB5C5] hover:text-white hover:bg-[#141F30]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#101827] border-b border-[#263347] px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-base font-medium ${
                  isActive
                    ? 'bg-[#141F30] text-sky-400 border border-sky-500/20'
                    : 'text-[#AAB5C5] hover:bg-[#141F30] hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/');
              const inputSection = document.getElementById('detection-section');
              if (inputSection) {
                inputSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="w-full mt-3 px-5 py-2.5 rounded-full text-center text-sm font-semibold text-white bg-gradient-to-r from-[#38BDF8] to-[#6366F1] shadow-glow-cyan"
          >
            Get Started
          </button>
        </div>
      )}
    </header>
  );
}

