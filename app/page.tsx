'use client';
import { useState } from 'react';
import { useAuth } from '../store/auth';
import axios from 'axios';
import { useRouter } from 'next/navigation';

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
    } catch (e:any) {
      alert(e?.response?.data?.error || 'Request failed');
    }
  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <form onSubmit={submit} className="w-full max-w-sm bg-white dark:bg-gray-800 p-6 rounded-xl shadow space-y-4">
        <h1 className="text-xl font-semibold">{isSignup ? 'Create account' : 'Welcome back'}</h1>
        {isSignup && (
          <input required placeholder="Name" className="w-full border rounded p-2 dark:bg-gray-900"
                  value={name} onChange={(e) => setName(e.target.value)} />
        )}
        <input required type="email" placeholder="Email" className="w-full border rounded p-2 dark:bg-gray-900"
                value={email} onChange={(e) => setEmail(e.target.value)} />
        <input required type="password" placeholder="Password" className="w-full border rounded p-2 dark:bg-gray-900"
                value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full rounded bg-black text-white py-2">{isSignup ? 'Sign up' : 'Log in'}</button>
        <p className="text-sm text-center">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button type="button" className="underline" onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? 'Log in' : 'Sign up'}
          </button>
        </p>
      </form>
    </main>
  );
}