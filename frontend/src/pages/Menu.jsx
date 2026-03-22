import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-hot-toast';
import { Clock, Plus, IndianRupee } from 'lucide-react';

const Menu = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();
  const canteenName = location.state?.canteen || 'Main Canteen';

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await api.get(`/menu?canteen=${encodeURIComponent(canteenName)}`);
        setSections(res.data);
      } catch (err) {
        toast.error('Failed to load menu');
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, [canteenName]);

  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
    </div>
  );

  const renderSection = (section) => (
    <div key={section.id} className="mb-12">
      <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
        <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
          section.isOpen ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'
        }`}>
          {section.isOpen ? `Available Now (${section.timingText})` : `Closed (${section.timingText})`}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {section.items.map((item) => (
          <div key={item.id} className={`card group transition-all duration-300 ${!section.isOpen ? 'opacity-70 grayscale-[30%]' : 'hover:shadow-xl'}`}>
            <div className={`h-48 rounded-t-xl flex items-center justify-center relative overflow-hidden ${!section.isOpen ? 'bg-gray-100' : 'bg-gradient-to-br from-brand-100 to-emerald-50'}`}>
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10"></div>
              
              {item.image ? (
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${!section.isOpen ? 'grayscale' : ''}`}
                />
              ) : (
                <span className={`text-5xl drop-shadow-sm font-bold uppercase tracking-tighter relative z-10 ${!section.isOpen ? 'text-gray-300' : 'text-brand-200'}`}>
                  {item.name.substring(0, 2)}
                </span>
              )}

              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-md text-sm font-bold text-gray-900 flex items-center z-20">
                <IndianRupee size={12} className="mr-1 inline text-gray-800" />
                ₹{item.price}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
              <p className="text-sm text-gray-500 mb-4 font-medium">{!section.isOpen ? 'Not taking orders' : 'Fresh & hot from the kitchen'}</p>
              <button
                disabled={!section.isOpen}
                onClick={() => {
                  addToCart(item);
                  toast.success(`${item.name} added to cart`);
                }}
                className={`w-full font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center transition-all group ${
                  !section.isOpen 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-brand-50 hover:bg-brand-500 text-brand-700 hover:text-white shadow-sm hover:shadow-brand-500/20'
                }`}
              >
                <Plus size={18} className="mr-2" />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{canteenName} Menu</h1>
          <p className="mt-2 text-gray-500 font-medium">Browse our all-day menu sections below.</p>
        </div>
        {cart.length > 0 && (
          <button 
            onClick={() => navigate('/cart')} 
            className="mt-4 md:mt-0 btn-primary shadow-brand-500/30 shadow-lg animate-bounce"
          >
            Review Cart ({cart.length} items)
          </button>
        )}
      </div>

      {sections.length > 0 ? (
        sections.map(section => renderSection(section))
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
           <Clock className="mx-auto h-12 w-12 text-gray-300 mb-4" />
           <h3 className="text-lg font-medium text-gray-900">No items available</h3>
           <p className="mt-1 text-gray-500">The selected canteen has no menu items configured.</p>
        </div>
      )}
      
    </div>
  );
};

export default Menu;
