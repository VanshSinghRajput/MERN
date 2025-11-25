import React, {useState} from 'react';
import axios from 'axios';
import Signup from './Signup';

export default function Login({onLogin}) {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      const { token, user } = res.data;
      localStorage.setItem('mp_token', token);
      localStorage.setItem('mp_user', JSON.stringify(user));
      if (remember) localStorage.setItem('mp_remember', '1');
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;
      onLogin(user);
    } catch (err) {
      alert('Login failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  // Inline SVG for eye (keeps alignment crisp)
  const EyeIcon = ({open=true}) => (
    open ? (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ) : (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M17.94 17.94A10 10 0 0 1 2 12s4-7 10-7c1.8 0 3.49.4 4.99 1.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M1 1l22 22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  );

  if (showSignup) {
    return <Signup onCancel={()=>setShowSignup(false)} onRegistered={(user, token) => { axios.defaults.headers.common['Authorization']='Bearer '+token; onLogin(user); }} />;
  }

  return (
    <div className="auth-hero">
      <div className="hero-bg" aria-hidden />
      <div className="login-wrap">
        <div className="login-card" role="region" aria-label="Login form">
          <h3>Login</h3>
          <p className="small-muted">Sign in with your university account</p>

          <form onSubmit={submit} style={{marginTop:12}}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" className="form-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
            </div>

            <div className="form-group input-with-action">
              <label htmlFor="password">Password</label>
              <input id="password" className="form-control" type={showPw ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} required />
              <button
                type="button"
                className="input-action"
                aria-label={showPw ? "Hide password" : "Show password"}
                onClick={()=>setShowPw(s=>!s)}
              >
                <EyeIcon open={!showPw} />
              </button>
            </div>

            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
              <label style={{display:'flex', gap:8, alignItems:'center', fontSize:14}}>
                <input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} />
                Remember
              </label>

              <a href="#" style={{fontSize:13, color:'var(--muted)'}}>Forgot password?</a>
            </div>

            <button className="btn-primary" type="submit" disabled={loading} aria-live="polite">
              {loading ? <>Signing in <span className="spinner-sm" /></> : 'Login'}
            </button>
          </form>

          <p className="mt-3 small-muted">
            Sample: instructor@college.com / pass123  OR student@college.com / pass123
          </p>

          <div style={{marginTop:14, borderTop:'1px dashed rgba(255,255,255,0.03)', paddingTop:12, textAlign:'center'}}>
            <span style={{fontSize:14}}>Don't have an account? </span>
            <button className="btn btn-sm btn-secondary" onClick={()=>setShowSignup(true)} style={{marginLeft:8}}>Sign up</button>
          </div>
        </div>
      </div>
    </div>
  );
}
