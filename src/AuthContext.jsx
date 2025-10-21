import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from './supabaseClient'; 

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const value = {
    session,
    signIn: (options) => supabase.auth.signInWithOAuth(options),
    signOut: () => supabase.auth.signOut(),
    signUp: (options) => supabase.auth.signUp(options),
    signInWithPassword: (options) => supabase.auth.signInWithPassword(options),
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}