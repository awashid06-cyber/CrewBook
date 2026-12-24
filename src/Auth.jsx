import React, { useState } from 'react';
import { supabase } from './lib/supabase';
import { HardHat, LockKeyhole, Mail } from 'lucide-react';

export default function Auth() {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const result = mode === 'signin'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
      if (result.error) throw result.error;
      if (mode === 'signup' && !result.data.session) {
        setMessage('Account created. Check your email to confirm your address, then sign in.');
      }
    } catch (error) {
      setMessage(error.message || 'Unable to authenticate. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-screen">
    <form className="auth-card" onSubmit={submit}>
      <div className="auth-brand"><span><HardHat size={24}/></span><div><b>CrewBook</b><small>WORKFORCE OS</small></div></div>
      <h1>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h1>
      <p>Sign in to securely manage your workforce.</p>
      <label>Email address<div className="auth-field"><Mail size={16}/><input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/></div></label>
      <label>Password<div className="auth-field"><LockKeyhole size={16}/><input type="password" required minLength={6} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} placeholder="At least 6 characters" value={password} onChange={e=>setPassword(e.target.value)}/></div></label>
      {message && <div className="auth-message">{message}</div>}
      <button className="primary-btn auth-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}</button>
      <div className="auth-switch">{mode === 'signin' ? "New to CrewBook?" : 'Already have an account?'} <button type="button" onClick={()=>{setMode(mode === 'signin' ? 'signup' : 'signin');setMessage('')}}>{mode === 'signin' ? 'Create account' : 'Sign in'}</button></div>
    </form>
  </main>;
}
