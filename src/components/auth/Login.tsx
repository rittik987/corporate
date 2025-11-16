'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, ArrowRight, Check, User, Phone } from 'lucide-react';
import { useAuth } from '@/lib/contexts/AuthContext';

type AuthStep = 'email' | 'otp' | 'signup' | 'password';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export function Login() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [focusedField, setFocusedField] = useState<'none' | 'email' | 'password'>('none');
  const [showPassword, setShowPassword] = useState(false);
  
  const [step, setStep] = useState<AuthStep>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const [returnUrl, setReturnUrl] = useState<string>('/dashboard');
  
  useEffect(() => {
    // Check URL query parameter first
    const urlFromQuery = searchParams.get('returnUrl');
    // Check localStorage for saved returnUrl (from Apply Now clicks)
    const savedReturnUrl = localStorage.getItem('returnUrl');
    
    if (urlFromQuery) {
      setReturnUrl(urlFromQuery);
    } else if (savedReturnUrl) {
      setReturnUrl(savedReturnUrl);
    }
  }, [searchParams]);

  const handleCheckEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/api/client-auth/check-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        if (data.data.exists) {
          setStep('password');
        } else {
          setStep('otp');
        }
      } else {
        setError(data.message || 'Something went wrong');
      }
    } catch (err) {
      setError('Failed to connect. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (otp.length !== 6) {
      setError('OTP must be 6 digits');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/api/client-auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStep('signup');
      } else {
        setError(data.message || 'Invalid OTP');
      }
    } catch (err) {
      setError('Failed to verify OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!name || !phone || !password) {
      setError('All fields are required');
      return;
    }
    
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/api/client-auth/complete-signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, name, phone, password }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        login(data.data.accessToken, data.data.user);
        setIsSuccess(true);
        
        // Clear returnUrl from localStorage after successful signup
        localStorage.removeItem('returnUrl');
        
        setTimeout(() => {
          router.push(returnUrl);
        }, 1500);
      } else {
        setError(data.message || 'Signup failed');
      }
    } catch (err) {
      setError('Failed to complete signup');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!password) {
      setError('Password is required');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/api/client-auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        login(data.data.accessToken, data.data.user);
        setIsSuccess(true);
        
        // Clear returnUrl from localStorage after successful login
        localStorage.removeItem('returnUrl');
        
        setTimeout(() => {
          router.push(returnUrl);
        }, 1500);
      } else {
        setError(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Failed to login');
    } finally {
      setIsLoading(false);
    }
  };

  const renderEmailStep = () => (
    <form onSubmit={handleCheckEmail}>
      <motion.div className="mb-5 relative" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
        <div className="relative">
          <motion.label htmlFor="email" style={{ position: 'absolute', left: '48px', top: email || focusedField === 'email' ? '8px' : '50%', transform: email || focusedField === 'email' ? 'translateY(0)' : 'translateY(-50%)', fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: email || focusedField === 'email' ? '12px' : '15px', color: focusedField === 'email' ? '#004D40' : '#94A3B8', transition: 'all 0.3s ease', pointerEvents: 'none', zIndex: 1, background: email || focusedField === 'email' ? 'rgba(255,255,255,0.9)' : 'transparent', padding: email || focusedField === 'email' ? '0 4px' : '0', borderRadius: '4px' }}>Email Address</motion.label>
          <motion.div className="absolute left-4 top-1/2 transform -translate-y-1/2" animate={focusedField === 'email' ? { rotate: [0, -10, 10, -10, 0], scale: [1, 1.1, 1] } : {}} transition={{ duration: 0.5 }}><Mail style={{ width: '18px', height: '18px', color: focusedField === 'email' ? '#004D40' : '#94A3B8' }} /></motion.div>
          <motion.input id="email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField('none')} whileFocus={{ scale: 1.02 }} transition={{ duration: 0.4 }} style={{ width: '100%', height: '54px', paddingLeft: '48px', paddingRight: '16px', paddingTop: email || focusedField === 'email' ? '16px' : '0', border: focusedField === 'email' ? '2px solid #004D40' : '2px solid rgba(226, 232, 240, 0.6)', borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '15px', color: '#333333', backgroundColor: 'rgba(255, 255, 255, 0.9)', boxShadow: focusedField === 'email' ? '0 0 0 4px rgba(0, 77, 64, 0.1)' : 'none', transition: 'all 0.3s ease', outline: 'none' }} />
        </div>
      </motion.div>
      {error && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ color: '#EF4444', fontSize: '14px', marginBottom: '16px', fontFamily: 'Inter, sans-serif' }}>{error}</motion.p>}
      <motion.button type="submit" className="w-full relative overflow-hidden" disabled={isLoading} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={!isLoading ? { y: -2, boxShadow: '0 12px 24px rgba(0, 77, 64, 0.3)' } : {}} whileTap={!isLoading ? { scale: 0.98 } : {}} transition={{ duration: 0.6, delay: 0.4 }} style={{ backgroundColor: '#004D40', color: '#FFFFFF', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '16px', height: '54px', borderRadius: isLoading ? '27px' : '12px', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', boxShadow: '0 8px 16px rgba(0, 77, 64, 0.2)', transition: 'all 0.3s ease', width: isLoading ? '54px' : '100%', margin: isLoading ? '0 auto' : '0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>{isLoading ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} style={{ width: '24px', height: '24px', border: '3px solid rgba(255,255,255,0.3)', borderTop: '3px solid white', borderRadius: '50%' }} /> : <><span>Continue</span><ArrowRight style={{ width: '18px', height: '18px' }} /></>}</motion.button>
    </form>
  );

  const renderOTPStep = () => (
    <form onSubmit={handleVerifyOTP}>
      <motion.p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#666666', marginBottom: '20px', textAlign: 'center' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>We&apos;ve sent a 6-digit code to <strong>{email}</strong></motion.p>
      <motion.div className="mb-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><input type="text" maxLength={6} placeholder="Enter OTP" value={otp} onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '')); setError(''); }} style={{ width: '100%', height: '54px', padding: '0 24px', border: '2px solid rgba(226, 232, 240, 0.6)', borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '20px', textAlign: 'center', letterSpacing: '8px', color: '#333333', backgroundColor: 'rgba(255, 255, 255, 0.9)', outline: 'none' }} /></motion.div>
      {error && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ color: '#EF4444', fontSize: '14px', marginBottom: '16px', fontFamily: 'Inter, sans-serif', textAlign: 'center' }}>{error}</motion.p>}
      <motion.button type="submit" className="w-full" disabled={isLoading} whileHover={!isLoading ? { y: -2 } : {}} whileTap={!isLoading ? { scale: 0.98 } : {}} style={{ backgroundColor: '#004D40', color: '#FFFFFF', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '16px', height: '54px', borderRadius: '12px', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', boxShadow: '0 8px 16px rgba(0, 77, 64, 0.2)' }}>{isLoading ? 'Verifying...' : 'Verify OTP'}</motion.button>
      <motion.button type="button" onClick={() => setStep('email')} style={{ marginTop: '16px', width: '100%', background: 'none', border: 'none', color: '#004D40', fontFamily: 'Inter, sans-serif', fontSize: '14px', cursor: 'pointer' }}>← Back to email</motion.button>
    </form>
  );

  const renderSignupStep = () => (
    <form onSubmit={handleCompleteSignup}>
      <motion.p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#666666', marginBottom: '20px', textAlign: 'center' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Complete your profile to continue</motion.p>
      <motion.div className="mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><div className="relative"><User style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: '#94A3B8' }} /><input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', height: '54px', paddingLeft: '48px', paddingRight: '16px', border: '2px solid rgba(226, 232, 240, 0.6)', borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontSize: '15px', backgroundColor: 'rgba(255, 255, 255, 0.9)', outline: 'none' }} /></div></motion.div>
      <motion.div className="mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}><div className="relative"><Phone style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: '#94A3B8' }} /><input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', height: '54px', paddingLeft: '48px', paddingRight: '16px', border: '2px solid rgba(226, 232, 240, 0.6)', borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontSize: '15px', backgroundColor: 'rgba(255, 255, 255, 0.9)', outline: 'none' }} /></div></motion.div>
      <motion.div className="mb-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}><div className="relative"><input type={showPassword ? 'text' : 'password'} placeholder="Create Password (min 8 characters)" value={password} onChange={(e) => setPassword(e.target.value)} onFocus={() => setFocusedField('password')} onBlur={() => setFocusedField('none')} style={{ width: '100%', height: '54px', paddingLeft: '20px', paddingRight: '48px', border: '2px solid rgba(226, 232, 240, 0.6)', borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontSize: '15px', backgroundColor: 'rgba(255, 255, 255, 0.9)', outline: 'none' }} /><button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8' }}>{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button></div></motion.div>
      {error && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ color: '#EF4444', fontSize: '14px', marginBottom: '16px', fontFamily: 'Inter, sans-serif', textAlign: 'center' }}>{error}</motion.p>}
      <motion.button type="submit" disabled={isLoading} whileHover={!isLoading ? { y: -2 } : {}} whileTap={!isLoading ? { scale: 0.98 } : {}} style={{ width: '100%', backgroundColor: '#004D40', color: '#FFFFFF', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '16px', height: '54px', borderRadius: '12px', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', boxShadow: '0 8px 16px rgba(0, 77, 64, 0.2)' }}>{isLoading ? 'Creating Account...' : 'Create Account'}</motion.button>
    </form>
  );

  const renderPasswordStep = () => (
    <form onSubmit={handleLogin}>
      <motion.p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#666666', marginBottom: '20px', textAlign: 'center' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Welcome back! Enter your password</motion.p>
      <motion.div className="mb-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><div className="relative"><motion.input type={showPassword ? 'text' : 'password'} placeholder="Password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} onFocus={() => setFocusedField('password')} onBlur={() => setFocusedField('none')} whileFocus={{ scale: 1.02 }} style={{ width: '100%', height: '54px', paddingLeft: '20px', paddingRight: '48px', border: focusedField === 'password' ? '2px solid #004D40' : '2px solid rgba(226, 232, 240, 0.6)', borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontSize: '15px', color: '#333333', backgroundColor: 'rgba(255, 255, 255, 0.9)', boxShadow: focusedField === 'password' ? '0 0 0 4px rgba(0, 77, 64, 0.1)' : 'none', transition: 'all 0.3s ease', outline: 'none' }} /><button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: focusedField === 'password' ? '#004D40' : '#94A3B8' }}>{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button></div></motion.div>
      <div className="flex justify-end mb-5"><a href="#" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '14px', color: '#FF7A59', textDecoration: 'none' }}>Forgot Password?</a></div>
      {error && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ color: '#EF4444', fontSize: '14px', marginBottom: '16px', fontFamily: 'Inter, sans-serif', textAlign: 'center' }}>{error}</motion.p>}
      <motion.button type="submit" disabled={isLoading || isSuccess} whileHover={!isLoading && !isSuccess ? { y: -2 } : {}} whileTap={!isLoading && !isSuccess ? { scale: 0.98 } : {}} style={{ width: '100%', backgroundColor: isSuccess ? '#10B981' : '#004D40', color: '#FFFFFF', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '16px', height: '54px', borderRadius: '12px', border: 'none', cursor: isLoading || isSuccess ? 'not-allowed' : 'pointer', boxShadow: '0 8px 16px rgba(0, 77, 64, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>{isLoading ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} style={{ width: '24px', height: '24px', border: '3px solid rgba(255,255,255,0.3)', borderTop: '3px solid white', borderRadius: '50%' }} /> : isSuccess ? <Check size={24} /> : <><span>Login to Dashboard</span><ArrowRight size={18} /></>}</motion.button>
      <motion.button type="button" onClick={() => setStep('email')} style={{ marginTop: '16px', width: '100%', background: 'none', border: 'none', color: '#004D40', fontFamily: 'Inter, sans-serif', fontSize: '14px', cursor: 'pointer' }}>← Use different email</motion.button>
    </form>
  );

  const renderForm = () => {
    switch (step) {
      case 'email': return renderEmailStep();
      case 'otp': return renderOTPStep();
      case 'signup': return renderSignupStep();
      case 'password': return renderPasswordStep();
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F4F7F6' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-dot-pattern" />
      
      <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-20" style={{ zIndex: 1 }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side - Illustration/Info */}
          <motion.div 
            className="hidden lg:flex lg:col-span-6 flex-col justify-center" 
            initial={{ opacity: 0, x: -50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '48px', color: '#004D40', lineHeight: 1.2, marginBottom: '16px' }}>
                  Welcome to<br />Corporate Sathi
                </h1>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px', color: '#666666', lineHeight: 1.6 }}>
                  Your trusted partner for seamless business registrations, tax filings, and legal compliance in India.
                </p>
              </motion.div>

              {/* Feature Items */}
              <motion.div 
                className="space-y-4 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {[
                  { icon: '✓', text: 'Quick & Easy Registration' },
                  { icon: '✓', text: 'Expert Legal Guidance' },
                  { icon: '✓', text: 'Secure Document Management' },
                  { icon: '✓', text: '24/7 Customer Support' }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#E0F2F1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#004D40', fontWeight: 700, fontSize: '18px' }}>
                      {feature.icon}
                    </div>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', color: '#333333' }}>
                      {feature.text}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Login Form */}
          <motion.div 
            className="lg:col-span-6 flex items-center justify-center" 
            initial={{ opacity: 0, x: 50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-full max-w-[480px] relative" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', borderRadius: '16px', padding: '48px', boxShadow: '0 10px 40px rgba(0, 77, 64, 0.1)', border: '1px solid rgba(0, 77, 64, 0.1)' }}>
              <motion.h2 
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '28px', color: '#004D40', marginBottom: '8px', textAlign: 'center' }} 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
              >
                {step === 'email' ? 'Welcome 👋' : step === 'otp' ? 'Verify Email' : step === 'signup' ? 'Complete Signup' : 'Welcome Back 👋'}
              </motion.h2>
              <motion.p 
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: '#666666', marginBottom: '32px', textAlign: 'center' }} 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
              >
                {step === 'email' ? "Let's start your business journey" : 'Continue to access your dashboard'}
              </motion.p>
              
              {renderForm()}

              {/* Trust Badge */}
              <motion.div 
                className="mt-6 pt-6 border-t border-gray-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex items-center justify-center gap-2 text-sm" style={{ color: '#666666', fontFamily: 'Inter, sans-serif' }}>
                  <span style={{ fontSize: '16px' }}>🔒</span>
                  <span>Secure & encrypted connection</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
