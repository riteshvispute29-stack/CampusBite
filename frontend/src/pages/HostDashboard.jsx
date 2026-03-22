import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { TrendingUp, RefreshCw, Layers, CheckCircle } from 'lucide-react';

const HostDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [profitStats, setProfitStats] = useState({ totalOrders: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [ordersRes, profitRes] = await Promise.all([
        api.get('/host/orders'),
        api.get('/host/profit')
      ]);
      setOrders(ordersRes.data);
      setProfitStats(profitRes.data);
    } catch (err) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 15000); // 15 sec polling
    return () => clearInterval(interval);
  }, []);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/host/orders/${orderId}/status`, { status: newStatus });
      toast.success(`Order marked as ${newStatus}`);
      fetchDashboardData();
    } catch (err) {
      toast.error('Failed to update status');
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
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Host Dashboard</h1>
        <button onClick={fetchDashboardData} className="btn-secondary flex items-center">
          <RefreshCw size={16} className="mr-2" /> Refresh Data
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-3xl p-6 text-white shadow-xl shadow-brand-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-brand-100 font-medium mb-1">Total Revenue Today</p>
              <h2 className="text-4xl font-black">₹{profitStats.totalRevenue}</h2>
            </div>
            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-brand-50 opacity-50 rounded-full blur-2xl"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-gray-500 font-medium mb-1">Total Orders Today</p>
              <h2 className="text-4xl font-black text-gray-900">{profitStats.totalOrders}</h2>
            </div>
            <div className="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <Layers className="h-8 w-8 text-brand-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Orders Management */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900">Recent Orders Management</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white border-b border-gray-100">
                <th className="py-4 px-6 font-semibold text-gray-500 text-sm">Token</th>
                <th className="py-4 px-6 font-semibold text-gray-500 text-sm">Customer</th>
                <th className="py-4 px-6 font-semibold text-gray-500 text-sm">Items</th>
                <th className="py-4 px-6 font-semibold text-gray-500 text-sm">Amount</th>
                <th className="py-4 px-6 font-semibold text-gray-500 text-sm">Status / Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 cursor-pointer group">
                    <span className="font-mono font-bold text-gray-900 group-hover:text-brand-600 transition-colors">#{order.tokenNumber}</span>
                    <div className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleTimeString()}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold uppercase mb-1 ${
                      order.userType === 'student' ? 'bg-blue-100 text-blue-800' :
                      order.userType === 'teacher' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.userType}
                    </span>
                    <div className="text-sm text-gray-600 truncate max-w-[150px]" title={order.userId?.email || 'N/A'}>
                      {order.userId?.moodleId || order.userId?.email || 'N/A'}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm font-medium text-gray-900 space-y-1">
                      {order.items.map((item, i) => (
                        <div key={i}>{item.qty}x {item.name}</div>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-bold text-gray-900">₹{order.totalAmount}</span>
                  </td>
                  <td className="py-4 px-6">
                    {order.status === 'Preparing' ? (
                      <button 
                        onClick={() => handleUpdateStatus(order._id, 'Ready')}
                        className="bg-brand-50 hover:bg-brand-500 text-brand-700 hover:text-white border border-brand-200 hover:border-brand-500 font-semibold py-2 px-4 rounded-lg flex items-center transition-all text-sm shadow-sm"
                      >
                        <CheckCircle size={16} className="mr-2" />
                        Mark Ready
                      </button>
                    ) : order.status === 'Ready' ? (
                      <button 
                        onClick={() => handleUpdateStatus(order._id, 'Completed')}
                        className="bg-gray-100 hover:bg-gray-800 text-gray-700 hover:text-white border border-gray-200 hover:border-gray-800 font-semibold py-2 px-4 rounded-lg flex items-center transition-all text-sm shadow-sm"
                      >
                        Complete
                      </button>
                    ) : (
                      <span className="inline-flex items-center text-gray-400 font-semibold text-sm">
                        <CheckCircle size={16} className="mr-1" />
                        Completed
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No orders found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HostDashboard;
