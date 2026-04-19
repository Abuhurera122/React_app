import React, { useState } from 'react';
import { login } from '../services/authServices';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, SetEmail] = useState("");
    const [password, Setpassword] = useState("");
    const [error, SetError] = useState(null);
    const navigate = useNavigate();
const handleLogin = async() => {
    const payload = {
        email,
        password
    }
    try {
        console.log("Attempting to login with payload:", payload);
        const response = await login(payload);
        console.log("Login response:", response);
         navigate("/home");
    } catch (error) {
        SetError(error.message);
        console.error("Login error:", error);
    }
}

  return (
    <div className='login' style={styles.login}>
        <input type='text' placeholder='email' style={styles.input} value={email} onChange={(e) => SetEmail(e.target.value)}/>
        <input type='password' placeholder='enter password' style={styles.input} value={password} onChange={(e) => Setpassword(e.target.value)}/>
        {error && 
        <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
        }
        <button style={styles.button} onClick={handleLogin}>Login</button>
    </div>
  )
}

const styles = {
    login: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
    },
    input: {
        marginBottom: '1rem',
        padding: '0.5rem',
        fontSize: '1rem',
    },
    button: {
        padding: '0.5rem 1rem',
        fontSize: '1rem',
        cursor: 'pointer',
        backgroundColor: '#007BFF',
    },
}
