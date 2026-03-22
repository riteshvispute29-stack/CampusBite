import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Store, Coffee, Pizza, ArrowRight } from 'lucide-react';

const CanteenSelection = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const canteens = [
    {
      id: 'main',
      name: 'Main Canteen',
      description: 'The classic campus hub for all your daily meals and thalis.',
      icon: <Store className="w-12 h-12 text-brand-500 mb-4" />,
      color: 'from-blue-500 to-brand-600',
      bgClass: 'bg-blue-50'
    },
    {
      id: 'yummy',
      name: 'Yummy Go',
      description: 'Fast food, snacks, and quick bites to grab on the go.',
      icon: <Pizza className="w-12 h-12 text-orange-500 mb-4" />,
      color: 'from-orange-400 to-red-500',
      bgClass: 'bg-orange-50'
    },
    {
      id: 'cafe',
      name: 'Cafe',
      description: 'Premium coffee, beverages, and freshly baked pastries.',
      icon: <Coffee className="w-12 h-12 text-amber-600 mb-4" />,
      color: 'from-amber-600 to-yellow-600',
      bgClass: 'bg-amber-50'
    }
  ];

  const handleSelect = (canteen) => {
    navigate('/menu', { state: { canteen: canteen.name } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Select a Canteen</h1>
        <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
          Welcome back, {user?.role}! Where would you like to order from today?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {canteens.map((canteen) => (
          <div 
            key={canteen.id}
            onClick={() => handleSelect(canteen)}
            className="group cursor-pointer bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
          >
            {/* Top right decorative circle */}
            <div className={`absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full opacity-20 transition-transform group-hover:scale-150 ${canteen.bgClass}`}></div>
            
            <div className="relative z-10">
              <div className={`inline-flex p-4 rounded-2xl mb-6 ${canteen.bgClass}`}>
                {canteen.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{canteen.name}</h2>
              <p className="text-gray-500 font-medium mb-8">
                {canteen.description}
              </p>
              
              <div className="flex items-center text-brand-600 font-bold group-hover:text-brand-700">
                View Menu <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
            
            {/* Bottom gradient border */}
            <div className={`absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r ${canteen.color}`}></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CanteenSelection;
