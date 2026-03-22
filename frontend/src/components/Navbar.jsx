import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Utensils, ShoppingCart, User as UserIcon, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const { cartItemCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-gradient-to-br from-brand-500 to-brand-600 rounded-xl group-hover:shadow-lg transition-all duration-300">
              <Utensils className="h-5 w-5 text-white transform group-hover:-rotate-12 transition-transform" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">
              Campus<span className="text-brand-600">Bite</span>
            </span>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {user.role === 'host' ? (
                  <Link to="/dashboard" className="text-gray-600 hover:text-brand-600 font-medium transition-colors">
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/canteens" className="text-gray-600 hover:text-brand-600 font-medium transition-colors">
                      Canteens
                    </Link>
                    <Link to="/tracking" className="text-gray-600 hover:text-brand-600 font-medium transition-colors">
                      My Orders
                    </Link>
                    <Link to="/cart" className="relative p-2 text-gray-600 hover:text-brand-600 transition-colors">
                      <ShoppingCart className="h-6 w-6" />
                      {cartItemCount > 0 && (
                        <span className="absolute top-0 right-0 h-5 w-5 bg-brand-500 text-white text-xs font-bold flex items-center justify-center rounded-full transform translate-x-1 -translate-y-1 shadow-sm">
                          {cartItemCount}
                        </span>
                      )}
                    </Link>
                  </>
                )}
                
                {/* User Dropdown / Profile icon */}
                <div className="flex items-center space-x-3 border-l border-gray-200 pl-4 ml-2">
                  <div className="flex items-center space-x-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 hidden sm:flex">
                    <UserIcon className="h-4 w-4 text-brand-600" />
                    <span className="text-sm font-medium text-gray-700 capitalize">{user.role}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <Link to="/login" className="btn-primary animate-fade-in-up">
                Login / Register
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
