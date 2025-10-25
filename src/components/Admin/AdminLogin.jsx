import React, { useState, useEffect } from 'react';
import { database } from '../../config/firebaseConfig';
import { ref, push, onValue } from 'firebase/database';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = ({ setIsAdmin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [retypePassword, setRetypePassword] = useState('');
  const [admins, setAdmins] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' }); 
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const adminRef = ref(database, 'admins');
    onValue(adminRef, (snapshot) => {
      const data = snapshot.val();
      const list = data ? Object.values(data) : [];
      setAdmins(list);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ text: '', type: '' });

    try {
      if (isSignup) {
        // Sign Up validations
        if (password !== retypePassword) {
          setMessage({ text: 'Passwords do not match', type: 'error' });
          return;
        }

        if (admins.length >= 3) {
          setMessage({ text: 'Registration limit reached (3 admins only)', type: 'error' });
          return;
        }
        
        const isTaken = admins.some((admin) => admin.username === username);
        if (isTaken) {
          setMessage({ text: 'Username already exists', type: 'error' });
          return;
        }

        const newAdmin = { username, password };
        await push(ref(database, 'admins'), newAdmin);
        setMessage({ 
          text: 'Admin registered successfully! You can now login.', 
          type: 'success' 
        });
        setIsSignup(false);
        setRetypePassword('');
      } else {
        // Login flow
        const valid = admins.find(
          (admin) => admin.username === username && admin.password === password
        );
        if (valid) {
          setIsAdmin(true);
          navigate('/admin');
        } else {
          setMessage({ text: 'Invalid username or password', type: 'error' });
        }
      }
    } catch (error) {
      setMessage({ 
        text: 'An error occurred. Please try again.', 
        type: 'error' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessage = () => {
    setMessage({ text: '', type: '' });
  };

  return (
    <div className="admin-auth">
      <h2 className="admin-auth__title">
        {isSignup ? 'Admin Sign Up' : 'Admin Login'}
      </h2>
      
      {message.text && (
        <div className={`admin-auth__message admin-auth__message--${message.type}`}>
          {message.text}
          <button 
            className="admin-auth__message-close" 
            onClick={clearMessage}
            aria-label="Close message"
          >
            &times;
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-auth__form">
        <input
          type="text"
          placeholder="Username"
          className="admin-auth__input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="admin-auth__input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {isSignup && (
          <input
            type="password"
            placeholder="Retype Password"
            className="admin-auth__input"
            value={retypePassword}
            onChange={(e) => setRetypePassword(e.target.value)}
            required
          />
        )}
        <button 
          type="submit" 
          className="admin-auth__button"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="admin-auth__spinner"></span>
          ) : (
            isSignup ? 'Sign Up' : 'Login'
          )}
        </button>
      </form>
      <p className="admin-auth__toggle-text">
        {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          className="admin-auth__toggle-button"
          onClick={() => {
            setIsSignup(!isSignup);
            setMessage({ text: '', type: '' });
            setRetypePassword('');
          }}
          type="button"
        >
          {isSignup ? 'Login' : 'Sign Up'}
        </button>
      </p>
    </div>
  );
};

export default AdminLogin;