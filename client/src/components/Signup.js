import React, {useState} from 'react';
import axios from 'axios';

export default function Signup({onCancel, onRegistered}) {
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      // restrict client-side to student role only
      await axios.post('http://localhost:5000/api/auth/register', { name, email, password, role: 'student' });

      // auto-login
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      const { token, user } = res.data;
      localStorage.setItem('mp_token', token);
      localStorage.setItem('mp_user', JSON.stringify(user));
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;

      if (onRegistered) onRegistered(user, token);
    } catch (err) {
      alert('Registration failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-hero">
      <div className="hero-bg" aria-hidden/>
      <div className="login-wrap">
        <div className="login-card" role="region" aria-label="Signup form">
          <h3>Create Student Account</h3>
          <p className="small-muted">Register as a student (instructors are created by admin)</p>
          <form onSubmit={submit} style={{marginTop:12}}>
            <div className="form-group">
              <label>Name</label>
              <input className="form-control" type="text" value={name} onChange={e=>setName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input className="form-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input className="form-control" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
            </div>

            <div style={{display:'flex', gap:8}}>
              <button className="btn-primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Sign up'}</button>
              <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
            </div>
          </form>

          <p className="mt-3 small-muted">Already registered? <button className="btn btn-sm btn-secondary" onClick={onCancel} style={{marginLeft:8}}>Sign in</button></p>
        </div>
      </div>
    </div>
  );
}
