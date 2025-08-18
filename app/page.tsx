'use client';
import { useState } from 'react';
import { useAuth } from '../store/auth';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { FiUser, FiMail, FiLock, FiSmile } from 'react-icons/fi';

export default function Page() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const setAuth = useAuth((s) => s.setAuth);
  const router = useRouter();
  const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const url = isSignup ? '/api/auth/signup' : '/api/auth/login';
      const payload = isSignup ? { email, password, name } : { email, password };
      const { data } = await axios.post(base + url, payload);
      setAuth({ token: data.token, user: data.user });
      router.push('/chat');
    } catch (e: any) {
      alert(e?.response?.data?.error || 'Request failed');
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-pink-200 via-indigo-200 to-yellow-100 dark:from-indigo-900 dark:via-fuchsia-900 dark:to-yellow-900 transition-colors duration-500">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl space-y-7 border-4 border-transparent bg-clip-padding animate-fade-in"
        style={{
          borderImage: 'linear-gradient(135deg, #f472b6 10%, #6366f1 60%, #facc15 100%) 1',
        }}
      >
        <div className="flex flex-col items-center gap-2 mb-2">
          <span className="bg-gradient-to-tr from-pink-400 via-indigo-400 to-yellow-400 p-3 rounded-full shadow-lg animate-bounce">
            <FiSmile className="w-8 h-8 text-white drop-shadow" />
          </span>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-indigo-500 to-yellow-400 text-center">
            {isSignup ? 'Create Account' : 'Welcome Back!'}
          </h1>
        </div>
        {isSignup && (
          <div className="relative">
            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400" />
            <input
              required
              placeholder="Name"
              className="w-full pl-11 border-2 border-pink-200 rounded-full px-4 py-3 bg-pink-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-300 transition font-semibold text-pink-700 dark:text-pink-200 placeholder-pink-300"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}
        <div className="relative">
          <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400" />
          <input
            required
            type="email"
            placeholder="Email"
            className="w-full pl-11 border-2 border-indigo-200 rounded-full px-4 py-3 bg-indigo-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition font-semibold text-indigo-700 dark:text-indigo-200 placeholder-indigo-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="relative">
          <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" />
          <input
            required
            type="password"
            placeholder="Password"
            className="w-full pl-11 border-2 border-yellow-200 rounded-full px-4 py-3 bg-yellow-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition font-semibold text-yellow-700 dark:text-yellow-200 placeholder-yellow-300"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          className="w-full rounded-full bg-gradient-to-r from-pink-500 via-indigo-500 to-yellow-400 text-white py-3 font-bold shadow-lg hover:from-pink-400 hover:to-yellow-300 transition-all duration-200 transform hover:scale-105"
        >
          {isSignup ? 'Sign up' : 'Log in'}
        </button>
        <p className="text-sm text-center text-gray-500 dark:text-gray-300">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            className="underline text-pink-600 dark:text-pink-300 font-bold hover:text-indigo-500 transition"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? 'Log in' : 'Sign up'}
          </button>
        </p>
      </form>
      {/* Animation keyframes */}
      <style>
        {`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95);}
          to { opacity: 1; transform: scale(1);}
        }
        .animate-fade-in {
          animation: fade-in 0.7s cubic-bezier(.4,2,.6,1) both;
        }
      `}</style>
    </main>
  );
}