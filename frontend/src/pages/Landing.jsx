import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Users, GraduationCap, Briefcase, User as UserIcon } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    localStorage.setItem('selectedRole', role);
    navigate('/login');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center bg-gray-50 relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      {/* Dynamic Background */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl sm:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
            Campus Life <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-emerald-600">
              Canteen Management
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg sm:text-xl text-gray-600 mx-auto font-medium">
            Smart dining experience for APSIT. Skip the queue, order ahead, and track your meals in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-16 px-4">
          
          {/* Admin Container */}
          <div 
            onClick={() => handleRoleSelect('host')}
            className="group relative bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-gray-100/50 hover:border-brand-500/30 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-50 to-brand-100 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <div className="relative">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 border border-gray-50">
                <ShieldAlert className="h-8 w-8 text-brand-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Host Portal</h2>
              <p className="text-gray-500 mb-6 line-clamp-2">Manage orders, update statuses, and track revenue seamlessly.</p>
              <div className="inline-flex items-center text-brand-600 font-semibold group-hover:translate-x-1 transition-transform">
                Admin Login <span className="ml-2">→</span>
              </div>
            </div>
          </div>

          {/* User Container Area */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100/50 relative overflow-hidden flex flex-col justify-center">
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-bl-full -mr-16 -mt-16"></div>
            
            <div className="relative z-10">
               <div className="flex items-center space-x-4 mb-6">
                 <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-gray-50">
                   <Users className="h-8 w-8 text-indigo-500" />
                 </div>
                 <h2 className="text-2xl font-bold text-gray-900">User Portal</h2>
               </div>
               <p className="text-gray-500 mb-6">Order your meals, track status, and view your history.</p>

               <div className="space-y-3">
                 <button onClick={() => handleRoleSelect('student')} className="w-full flex items-center p-3 rounded-xl border border-gray-100 hover:border-indigo-300 hover:bg-indigo-50 transition-all group">
                    <GraduationCap className="h-5 w-5 text-indigo-400 mr-3 group-hover:text-indigo-600 transition-colors" />
                    <span className="font-semibold text-gray-700 group-hover:text-indigo-900">Student Login</span>
                 </button>
                 <button onClick={() => handleRoleSelect('teacher')} className="w-full flex items-center p-3 rounded-xl border border-gray-100 hover:border-purple-300 hover:bg-purple-50 transition-all group">
                    <Briefcase className="h-5 w-5 text-purple-400 mr-3 group-hover:text-purple-600 transition-colors" />
                    <span className="font-semibold text-gray-700 group-hover:text-purple-900">Faculty Login</span>
                 </button>
                 <button onClick={() => handleRoleSelect('guest')} className="w-full flex items-center p-3 rounded-xl border border-gray-100 hover:border-teal-300 hover:bg-teal-50 transition-all group">
                    <UserIcon className="h-5 w-5 text-teal-400 mr-3 group-hover:text-teal-600 transition-colors" />
                    <span className="font-semibold text-gray-700 group-hover:text-teal-900">Guest Login</span>
                 </button>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Landing;
