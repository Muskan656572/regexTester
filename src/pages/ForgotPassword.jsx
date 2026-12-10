import React, { useState } from 'react'
import './Forgot-Password.css'

function ForgotPassword() {

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
        setMessage('Please enter your email address!');
        setMessageType('error');
        return;
    }

    try {
        const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/forgot-password`,
        {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email })
        }
        );

    const data = await response.json();

    if (response.ok) {
      setMessage(data.message);
      setMessageType('success');
      setEmail('');
    } else {
      setMessage(data.message);
      setMessageType('error');
    }

    } catch (error) {
        console.error('Forgot Password Error:', error);
        setMessage('Something went wrong. Please try again!');
        setMessageType('error');
    }
    };
  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">
        <h1>Forgot Password?</h1>
        <p>Enter your email address to receive a password reset link.</p>
        <form className="forgot-password-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Email Address</label>
                <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <button type="submit">
                Send Reset Link
            </button>
            {message && (
                <div className={`forgot-message ${messageType}`}>
                    {message}
                </div>
            )}
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword