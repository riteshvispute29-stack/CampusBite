import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Mail, KeyRound, User, Briefcase, GraduationCap } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { loginUser } = useContext(AuthContext);
  const selectedRole = localStorage.getItem('selectedRole') || 'guest';
  
  // States
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Student/Teacher States
  const [moodleId, setMoodleId] = useState('');
  const [password, setPassword] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) return toast.error('Please enter your email');
    setLoading(true);
    try {
      await api.post('/auth/send-otp', { email, role: selectedRole });
      setIsOtpSent(true);
      toast.success('OTP sent to your email!');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Error sending OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return toast.error('Please enter OTP');
    setLoading(true);
    try {
      const res = await api.post('/auth/verify-otp', { email, otp, role: selectedRole });
      loginUser(res.data.user, res.data.token);
      toast.success('Logged in successfully!');
      
      if (res.data.user.role === 'host') navigate('/dashboard');
      else navigate('/canteens');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleAcademicLogin = async (e) => {
    e.preventDefault();
    if (!moodleId || !password) return toast.error('Please fill all fields');
    if (moodleId.length !== 8) return toast.error('ID must be exactly 8 digits');
    setLoading(true);
    try {
      const res = await api.post('/auth/login-academic', { id: moodleId, password, role: selectedRole });
      loginUser(res.data.user, res.data.token);
      toast.success(`Welcome ${selectedRole}!`);
      navigate('/canteens');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Invalid Credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] relative overflow-hidden bg-gray-50">
      {/* Decorative background vectors */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-200 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-300 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

      <div className="w-full max-w-md p-8 bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            {selectedRole === 'host' ? 'Host Admin Login' : 
             selectedRole === 'student' ? 'Student Login' :
             selectedRole === 'teacher' ? 'Faculty Login' : 'Guest Access'}
          </h2>
          <p className="mt-3 text-sm text-gray-500 font-medium">
            Please authenticate to continue
          </p>
        </div>

        {/* Academic Form vs OTP Form */}
        {['student', 'teacher'].includes(selectedRole) ? (
          <form onSubmit={handleAcademicLogin} className="space-y-6">
            <div className="relative group">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Moodle ID / Faculty ID</label>
              <div className="absolute inset-y-0 left-0 pt-6 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-500 transition-colors">
                <User size={18} />
              </div>
              <input
                type="text"
                placeholder="e.g., 12345678 (8-Digit ID)"
                maxLength={8}
                value={moodleId}
                onChange={(e) => setMoodleId(e.target.value)}
                className="input-field pl-10 h-12 tracking-wide font-medium"
              />
            </div>

            <div className="relative group">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <div className="absolute inset-y-0 left-0 pt-6 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-500 transition-colors">
                <KeyRound size={18} />
              </div>
              <input
                type="password"
                placeholder="ID@apsit"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-10 h-12"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-12 flex justify-center items-center text-lg shadow-brand-500/30 shadow-lg relative overflow-hidden group"
            >
              <span className="relative z-10">{loading ? 'Authenticating...' : 'Secure Login'}</span>
              <div className="absolute inset-0 h-full w-full border-t border-brand-400/50 group-hover:bg-white/10 transition-colors"></div>
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            {!isOtpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-6">
                <div className="relative group">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                  <div className="absolute inset-y-0 left-0 pt-6 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-500 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field pl-10 h-12"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary h-12 shadow-brand-500/30 shadow-lg"
                >
                  {loading ? 'Sending Request...' : 'Get OTP Code'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-6 animate-fade-in">
                <div className="relative group">
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-semibold text-gray-700">6-Digit OTP</label>
                    <button type="button" onClick={() => setIsOtpSent(false)} className="text-xs text-brand-600 hover:text-brand-700 font-medium">Change Email</button>
                  </div>
                  <div className="absolute inset-y-0 left-0 pt-6 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-500 transition-colors">
                    <KeyRound size={18} />
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter 6 digit code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="input-field pl-10 h-12 tracking-widest text-center font-bold text-xl placeholder:font-normal placeholder:text-sm placeholder:tracking-normal"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary h-12 shadow-brand-500/30 shadow-lg group relative overflow-hidden"
                >
                  {loading ? 'Verifying...' : 'Verify OTP & Login'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Change Role Link */}
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500 font-medium">
            Selected wrong portal?{' '}
            <button 
              onClick={() => navigate('/')} 
              className="text-brand-600 font-bold hover:text-brand-700 transition-colors hover:underline"
            >
              Go Back
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
