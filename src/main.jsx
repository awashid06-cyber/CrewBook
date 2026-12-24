import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Auth from './Auth.jsx';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import './styles.css';

function Root() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (!isSupabaseConfigured) {
    return <main className="auth-screen"><section className="auth-card"><div className="auth-brand"><span>CB</span><div><b>CrewBook</b><small>SETUP REQUIRED</small></div></div><h1>Connect your database</h1><p>Add your Supabase project URL and publishable key as environment variables to enable secure sign-in.</p><code>VITE_SUPABASE_URL</code><code>VITE_SUPABASE_PUBLISHABLE_KEY</code><p className="auth-message">Do not add secret or service-role keys to frontend code or GitHub.</p></section></main>;
  }
  if (loading) return <main className="auth-screen"><div className="auth-loading">Loading CrewBook…</div></main>;
  return session ? <App /> : <Auth />;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><Root /></React.StrictMode>);
