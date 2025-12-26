import React, { useState, useEffect } from 'react';
import keycloak from './keycloak';
import axios from 'axios';
import './App.css';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [data, setData] = useState(null);
  const [users, setUsers] = useState(null); // New state for users list
  const [error, setError] = useState(null);
  const [hasAdminRole, setHasAdminRole] = useState(false);

  useEffect(() => {        
    keycloak.init({
      onLoad: 'check-sso',//// 'check-sso' checks if you are logged in without forcing a redirect


      checkLoginIframe: false // Prevents some common browser security issues during dev
      })
      .then((auth) => {
        setAuthenticated(auth);  // auth is true if logged in, false if not
        if (auth) {
          console.log("Access Token:", keycloak.token);
    console.log("User Details:", keycloak.tokenParsed);
    console.log("User Roles:", keycloak.realmAccess?.roles);
    console.log("Username:", keycloak.tokenParsed.preferred_username);
          setHasAdminRole(keycloak.hasRealmRole('admin'));
        }  
        console.log("Authenticated:", auth);
      })
      .catch((err) => {
        console.error("Initialization error:", err);
      });

    keycloak.onTokenExpired = () => {
      keycloak.updateToken(30)
        .then(() => console.log("Token refreshed"))
        .catch(() => {
          console.error("Refresh failed, session expired");
          keycloak.login();
        });
    };
  }, []);

  const login = () => keycloak.login();
  const logout = () => keycloak.logout();

  const fetchSecureData = async () => {
    try {
      await keycloak.updateToken(5);
      console.log("Token updated"   , keycloak.token);
      
      const response = await axios.get('http://localhost:8081/secure', {
        headers: {
          Authorization: `Bearer ${keycloak.token}`
        }
      });
      setData(response.data);
      setError(null);
      setUsers(null);
    } catch (err) {
      console.error(err);
      if (err.message?.includes("Failed to refresh")) {
         keycloak.login();
      } else {
         setError("Session expired or failed to fetch secure data.");
      }
    }
  };

  const fetchAdminData = async () => {
    try {
      await keycloak.updateToken(5);

      const response = await axios.get('http://localhost:8081/admin', {
        headers: {
          Authorization: `Bearer ${keycloak.token}`
        }
      });
      setData(response.data);
      setError(null);
      setUsers(null);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        setError("Access Denied: You do not have the 'admin' role.");
      } else if (err.message?.includes("Failed to refresh")) {
        keycloak.login();
      } else {
        setError("Failed to fetch admin data.");
      }
    }
  };

  const fetchPublicData = async () => {
    try {
      const response = await axios.get('http://localhost:8081/public');
      setData(response.data);
      setError(null);
      setUsers(null);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch public data.");
    }
  };

  const fetchUsers = async () => {
    try {
      await keycloak.updateToken(5);
      const response = await axios.get('http://localhost:8082/api/import/users', {
         headers: {
           Authorization: `Bearer ${keycloak.token}`
         }
      });
      setUsers(response.data);
      setData(null); // Clear other data view
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch uploaded users.");
    }
  };

  if (authenticated === null) {
    return <div>Loading...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Keycloak + React + RBAC</h1>
        
        <div className="controls">
          {!authenticated ? (
            <button className="primary" onClick={login}>Login</button>
          ) : (
            <>
              <button className="secondary" onClick={logout}>Logout</button>
              <div className="user-info">
                <p>Welcome, <strong>{keycloak.tokenParsed?.preferred_username}</strong></p>
                {hasAdminRole && <span className="admin-badge">Admin</span>}
              </div>
            </>
          )}
        </div>

        <div className="api-actions">
          <button onClick={fetchPublicData}>Fetch Public Data</button>
          <button onClick={fetchSecureData}>Fetch Secure Data</button>
          {hasAdminRole && (
            <>
              <button className="admin-btn" onClick={fetchAdminData}>Fetch Admin Only Data</button>
              <button className="secondary" onClick={fetchUsers}>View Uploaded Users</button>
            </>
          )}
        </div>

        {error && <div className="error-box">{error}</div>}
        
        {data && (
          <div className="data-box">
            <h3>Response from Backend:</h3>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}

        {users && (
           <div className="data-box">
             <h3>Uploaded Users:</h3>
             <table className="users-table">
               <thead>
                 <tr>
                   <th>ID</th>
                   <th>Username</th>
                   <th>Email</th>
                   <th>First Name</th>
                   <th>Last Name</th>
                   <th>Department</th>
                 </tr>
               </thead>
               <tbody>
                 {users.map(user => (
                   <tr key={user.id}>
                     <td>{user.id}</td>
                     <td>{user.username}</td>
                     <td>{user.email}</td>
                     <td>{user.firstName}</td>
                     <td>{user.lastName}</td>
                     <td>{user.department}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}
      </header>
    </div>
  );
}

export default App;
