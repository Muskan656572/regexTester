import React from 'react'
import { useState } from 'react'
import './Signup.css'
import { Link, useNavigate } from 'react-router-dom'
function Signup() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setMessageType('');
    if (!name || !email || !password) {
        setMessage('Please fill in all fields!');
        setMessageType('error');
        return;
    }
    if (password.length < 8) {
        setMessage('Password must be at least 8 characters long!');
        setMessageType('error');
        return;
    }

    try{
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/signup`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
        });

        const data = await response.json();

        console.log(data);

        if (response.ok) {
            setMessage(data.message);
            setMessageType('success');
            
            
        } else {
            setMessage(data.message);
            setMessageType('error');
        }
    }catch(error){
        setMessage('Something went wrong. Please try again!');
        setMessageType('error');
    }
    };
  return (
    <div className="signup-page">
        <div className="signup-card">
            <h1>Create Account</h1>
            <p>Join Regex Tester today</p>
            {message && (
                <div className={`signup-message ${messageType}`}>
                    {message}
                    
                </div>
            )}

            <form className="signup-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit">Create Account</button>
            </form>


            <div className="login-text">
                Already have an account? <Link to ="/login">Login</Link>
            </div>

        </div>
    </div>
  )
}

export default Signup
