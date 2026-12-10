import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './ResetPassword.css'

function ResetPassword() {

  const { token } = useParams();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
        setMessage('Please fill in both password fields!');
        setMessageType('error');
        return;
    }
    if ( newPassword.length < 8) {
        setMessage('Password must be at least 8 characters long!');
        setMessageType('error');
        return;
    }

    if (newPassword !== confirmPassword) {
        setMessage('Passwords do not match!');
        setMessageType('error');
        return;
    }
    try {
        const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/reset-password`,
        {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({
            token,
            newPassword
            })
        }
        );

        const data = await response.json();

        if (response.ok) {
        setMessage(data.message);
        setMessageType('success');
        setNewPassword('');
        setConfirmPassword('');

        setTimeout(() => {
            navigate('/login');
        }, 2000);

        } else {
        setMessage(data.message);
        setMessageType('error');
        }

    } catch (error) {
        console.error('Reset Password Error:', error);
        setMessage('Something went wrong. Please try again!');
        setMessageType('error');
    }
  };
  return (
    <div className="reset-password-page">
      <div className="reset-password-card">
        <h1>Reset Password</h1>
        <p>Enter your new password below.</p>
        <form className="reset-password-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>New Password</label>
                <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Confirm Password</label>
                <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                />
            </div>

            <button type="submit">
                Reset Password
            </button>

            {message && (
                <div className={`reset-message ${messageType}`}>
                    {message}
                </div>
            )}
        </form>
      </div>

    </div>


  )
}

export default ResetPassword