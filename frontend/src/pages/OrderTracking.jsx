import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { RefreshCw, Clock, CheckCircle, Package } from 'lucide-react';

const OrderTracking = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/user');
      setOrders(res.data);
    } catch (err) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Preparing':
        return <Package className="text-yellow-500 animate-pulse w-6 h-6" />;
      case 'Ready':
        return <CheckCircle className="text-brand-500 w-6 h-6" />;
      case 'Completed':
        return <CheckCircle className="text-gray-400 w-6 h-6" />;
      default:
        return <Clock className="text-gray-400 w-6 h-6" />;
    }
  };

  if (loading) return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Your Orders</h1>
        <button 
          onClick={fetchOrders} 
          className="btn-secondary flex items-center shadow-sm text-sm"
        >
          <RefreshCw size={16} className="mr-2" />
          Refresh
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <Clock className="mx-auto h-12 w-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No active orders</h3>
          <p className="mt-1 text-gray-500">Go to the menu to place an order</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order._id} className="card p-6 flex flex-col md:flex-row justify-between items-start md:items-center">
              
              <div className="mb-4 md:mb-0">
                <div className="flex items-center space-x-3 mb-2">
                  {getStatusIcon(order.status)}
                  <h3 className="text-xl font-bold font-mono text-gray-900 shadow-sm border border-gray-100 bg-gray-50 px-3 py-1 rounded-lg">
                    TOKEN: {order.tokenNumber}
                  </h3>
                </div>
                
                <p className="text-sm font-semibold text-gray-500 mb-3">
                  Placed on {new Date(order.createdAt).toLocaleString()}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {order.items.map((item, idx) => (
                    <span key={idx} className="bg-brand-50 text-brand-700 font-medium px-3 py-1 rounded-full text-sm border border-brand-100">
                      {item.qty}x {item.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-end w-full md:w-auto mt-4 md:mt-0 pt-4 border-t border-gray-100 md:border-none md:pt-0">
                <span className={`px-4 py-2 rounded-xl text-sm justify-center flex font-bold tracking-wide shadow-sm border w-full md:w-auto ${
                  order.status === 'Preparing' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 
                  order.status === 'Ready' ? 'bg-brand-500 text-white shadow-brand-500/30' : 
                  'bg-gray-100 text-gray-600 border-gray-200'
                }`}>
                  {order.status}
                </span>
                <span className="text-2xl font-black text-gray-900 mt-3 md:mt-2">
                  ₹{order.totalAmount}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderTracking;
