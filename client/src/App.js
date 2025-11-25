import React, {useState, useEffect} from 'react';
import Login from './components/Login';
import InstructorDashboard from './components/InstructorDashboard';
import StudentDashboard from './components/StudentDashboard';

// Use uploaded path here (fallback to public logo if you copied it)
const UPLOADED_LOGO = '/university_logo.jpg'; // if you copied into client/public
// const UPLOADED_LOGO = '/mnt/data/96a7723d-8950-4bff-bb74-07524787dae6.jpg'; // alternative absolute

export default function App(){
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('dark'); // default to dark (user requested)

  useEffect(()=> {
    const u = localStorage.getItem('mp_user');
    if (u) setUser(JSON.parse(u));
    const t = localStorage.getItem('mp_theme') || 'dark';
    setTheme(t);
    document.documentElement.setAttribute('data-theme', t);
  }, []);

  const toggleTheme = () => {
    const t = theme === 'dark' ? 'light' : 'dark';
    setTheme(t);
    localStorage.setItem('mp_theme', t);
    document.documentElement.setAttribute('data-theme', t);
  };

  const logout = () => {
    localStorage.removeItem('mp_token');
    localStorage.removeItem('mp_user');
    window.location.reload();
  };

  return (
    <div>
      <div className="header-bar">
        <img className="logo" src={UPLOADED_LOGO} alt="University logo"/>
        <div>
          <div className="title">Maharaja Ranjit Singh Punjab Technical University</div>
          <div className="subtitle">Student Course &amp; Assignment Management — Minor Project</div>
        </div>

        <div style={{marginLeft:'auto', display:'flex', alignItems:'center', gap:12}}>
          <button
            className="btn btn-sm btn-secondary"
            onClick={toggleTheme}
            title="Toggle theme"
            aria-label="Toggle theme"
            style={{background:'transparent', color:'white', border:'1px solid rgba(255,255,255,0.12)'}}
          >
            {theme === 'dark' ? 'Dark' : 'Light'}
          </button>

          {user ? (
            <div style={{fontSize:14, color:'white', textAlign:'right'}}>
              <div style={{fontWeight:600}}>{user.name}</div>
              <div className="small-muted" style={{color:'rgba(255,255,255,0.9)'}}>{user.role}</div>
              <div style={{marginTop:6}}>
                <button className="btn btn-sm btn-secondary" onClick={logout}>Logout</button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="container">
        <div className="card-custom">
          {!user && <Login onLogin={setUser} />}
          {user && user.role==='instructor' && <InstructorDashboard user={user} />}
          {user && user.role==='student' && <StudentDashboard user={user} />}
        </div>

        <footer className="project-footer">
          Built with MERN • © {new Date().getFullYear()} Maharaja Ranjit Singh Punjab Technical University
        </footer>
      </div>
    </div>
  );
}
