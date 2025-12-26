import React, { useState, useEffect } from 'react';
import keycloak from './keycloak';
import DataImport from './components/DataImport';
import './App.css';

function App() {
  const [authenticated, setAuthenticated] = useState(null);
  const [user, setUser] = useState(null);



  

  useEffect(() => {
    keycloak.init({ 
      onLoad: 'check-sso',
      silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html'
    })
    .then((auth) => {
      setAuthenticated(auth);
      if (auth) {
        setUser(keycloak.tokenParsed);
      }
    })
    .catch((err) => console.error("SSO Check failed", err));
  }, []);

  const login = () => keycloak.login();
  const logout = () => keycloak.logout();

  if (authenticated === null) return <div className="loading">Checking session...</div>;

  return (
    <div className="analytics-dashboard">
      <nav className="navbar">
         <h2>📄 ReportHub</h2>
        <div className="user-section">
          {authenticated ? (
            <>
              <span>Welcome, <strong>{user?.preferred_username}</strong></span>
              <button onClick={logout} className="logout-btn">Logout</button>
            </>
          ) : (
            <button onClick={login} className="login-btn">Login to View Data</button>
          )}
        </div>
      </nav>

      <main className="content">
        {!authenticated ? (
          <div className="hero">
           <h1>Intelligent Reporting Portal</h1>
<p>Seamlessly transform Excel data into production-ready PDF reports.</p>
            <button onClick={login} className="cta-btn">Get Started</button>
          </div>
        ) : (
//           <div className="dashboard-grid">
            <DataImport />
//           <div className="card">
//   <h3>Recent Imports</h3>
//   <div className="chart-placeholder">12 Files</div>
//   <p>Processed this week</p>
// </div>
// <div className="card">
//   <h3>PDF Generations</h3>
//   <div className="chart-placeholder">85 Docs</div>
//   <p>Exported successfully</p>
// </div>
// <div className="card">
//   <h3>Storage Status</h3>
//   <div className="status-badge online">OPTIMIZED</div>
//   <p>Database is synchronized</p>
// </div>
//           </div>
        )}
      </main>
    </div>
  );
}

export default App;