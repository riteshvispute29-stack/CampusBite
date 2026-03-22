import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { CheckCircle, Clock, MapPin, Download } from 'lucide-react';

const CheckoutBill = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const order = state?.order;

  if (!order) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">Order details not found.</p>
        <button onClick={() => navigate('/menu')} className="btn-primary">Go to Menu</button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in-up">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brand-100 mb-6">
          <CheckCircle className="w-10 h-10 text-brand-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Order Confirmed!</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
          Your order has been sent to the kitchen. Keep this token number safe to collect your food.
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-brand-500/10 border border-gray-100 overflow-hidden print:shadow-none print:border-none">
        {/* Token Header */}
        <div className="bg-gradient-to-r from-brand-600 to-emerald-600 p-8 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
          
          <p className="text-brand-100 font-medium uppercase tracking-widest text-sm mb-2 relative z-10">Token Number</p>
          <p className="text-6xl sm:text-7xl font-black tracking-tight drop-shadow-md relative z-10">{order.tokenNumber}</p>
        </div>

        {/* Bill Content */}
        <div className="p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row justify-between border-b border-gray-100 pb-8 mb-8">
            <div>
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Order Info</p>
              <div className="flex items-center text-gray-700 font-medium mb-1">
                <Clock size={16} className="mr-2 text-brand-500" />
                {new Date(order.createdAt).toLocaleString()}
              </div>
              <div className="flex items-center text-gray-700 font-medium">
                <MapPin size={16} className="mr-2 text-brand-500" />
                Campus Canteen
              </div>
            </div>
            <div className="mt-6 sm:mt-0 text-left sm:text-right">
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Order ID</p>
              <p className="text-gray-900 font-mono font-medium">#{order._id.slice(-8).toUpperCase()}</p>
            </div>
          </div>

          <table className="w-full text-left mb-8">
            <thead>
              <tr className="border-b-2 border-gray-100">
                <th className="py-3 font-semibold text-gray-400 uppercase tracking-wider text-sm">Item</th>
                <th className="py-3 font-semibold text-gray-400 uppercase tracking-wider text-sm text-center">Qty</th>
                <th className="py-3 font-semibold text-gray-400 uppercase tracking-wider text-sm text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-50">
                  <td className="py-4 text-gray-900 font-medium">{item.name}</td>
                  <td className="py-4 text-gray-600 text-center font-medium">{item.qty}</td>
                  <td className="py-4 text-gray-900 text-right font-medium">₹{item.price * item.qty}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="2" className="pt-8 text-right font-bold text-gray-500 text-lg pr-4">Total Amount:</td>
                <td className="pt-8 text-right font-black text-brand-600 text-2xl">₹{order.totalAmount}</td>
              </tr>
            </tfoot>
          </table>

          <div className="bg-blue-50 border border-blue-100 text-blue-800 p-4 rounded-xl flex items-start space-x-3 print:hidden">
             <div className="mt-0.5">ℹ️</div>
             <p className="text-sm font-medium">Please show this screen at the counter when your tracking status updates to <strong>Ready</strong>.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center print:hidden">
        <button onClick={() => navigate('/tracking')} className="btn-primary flex-1 max-w-xs justify-center shadow-lg shadow-brand-500/20">
          Track Order Status
        </button>
        <button onClick={handlePrint} className="btn-secondary flex-1 max-w-xs justify-center flex items-center">
          <Download size={18} className="mr-2" />
          Save / Print Receipt
        </button>
      </div>
    </div>
  );
};

export default CheckoutBill;
