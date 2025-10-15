import React from 'react';
import { NavLink as RouterNavLink, Link } from 'react-router-dom';
import { Dumbbell, LogOut, UserCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NavLink = ({ to, children }) => (
  <RouterNavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? 'text-primary'
          : 'text-slate-600 hover:text-slate-900'
      }`
    }
  >
    {children}
  </RouterNavLink>
);

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center">
            <Dumbbell className="h-7 w-7 text-primary" />
            <span className="ml-2 text-xl font-bold text-slate-800">Fittrack</span>
          </Link>
          
          {user && (
            <div className="flex items-center">
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <NavLink to="/">Dashboard</NavLink>
                  <NavLink to="/workouts">Workouts</NavLink>
                  <NavLink to="/tutorials">Tutorials</NavLink>
                  <NavLink to="/blogs">Blogs</NavLink>
                  <NavLink to="/contact">Contact</NavLink>
                </div>
              </div>
              <div className="ml-4 flex items-center">
                <span className="text-sm font-medium text-slate-600 hidden sm:block">Welcome, {user.name}</span>
                <button
                  onClick={logout}
                  className="ml-4 p-2 rounded-full text-slate-500 hover:text-primary hover:bg-slate-100 transition-colors"
                  aria-label="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
