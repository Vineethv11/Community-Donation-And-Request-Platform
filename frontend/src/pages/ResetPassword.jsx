import React, { useState } from 'react';
import api from '../utils/api';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaHeart, FaLock, FaCheckCircle } from 'react-icons/fa';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        const resetToken = token || otp;
        if (!resetToken) {
            setError('Please provide a valid Reset Token or OTP');
            return;
        }

        setLoading(true);
        setError('');
        try {
            await api.put(`/auth/reset-password/${resetToken}`, { password });
            setSuccess(true);
            setTimeout(() => navigate('/login'), 3000);
        } catch (err) {
            setError(err.response?.data?.msg || 'OTP/Link is invalid or has expired');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="hero-bg-glow"></div>

            <div className="container-premium auth-flex-center animate-fade-in">
                <div className="auth-card-premium glass-morphism">
                    <div className="auth-card-inner">
                        <div className="brand-header text-center mb-5">
                            <div className="brand-logo-glow mb-4">
                                <FaHeart />
                            </div>
                            <h2 className="hero-title-sm mb-2">Set New Password</h2>
                            <p className="text-muted-premium">Enter your OTP and choose a strong password</p>
                        </div>

                        {!success ? (
                            <form onSubmit={handleSubmit} className="premium-form">
                                {!token && (
                                    <div className="premium-field mb-4">
                                        <label className="premium-label">6-Digit OTP</label>
                                        <div className="premium-input-wrapper">
                                            <input
                                                type="text"
                                                className="premium-input-field text-center"
                                                placeholder="000000"
                                                value={otp}
                                                onChange={(e) => setOtp(e.target.value)}
                                                required
                                                maxLength="6"
                                                style={{ letterSpacing: '8px', fontSize: '1.5rem', fontWeight: 'bold' }}
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="premium-field mb-4">
                                    <label className="premium-label">New Password</label>
                                    <div className="premium-input-wrapper">
                                        <input
                                            type="password"
                                            className="premium-input-field"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            minLength="6"
                                        />
                                    </div>
                                </div>

                                <div className="premium-field mb-5">
                                    <label className="premium-label">Confirm Password</label>
                                    <div className="premium-input-wrapper">
                                        <input
                                            type="password"
                                            className="premium-input-field"
                                            placeholder="••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary w-100 py-3 mb-4 btn-premium-auth" disabled={loading}>
                                    {loading ? 'Updating...' : 'Reset Password'}
                                </button>

                                {error && <div className="alert alert-danger bg-danger text-white border-0 mb-4">{error}</div>}
                            </form>
                        ) : (
                            <div className="success-box text-center">
                                <div className="icon-circle success mb-4">
                                    <FaCheckCircle />
                                </div>
                                <h4 className="mb-3">Password Updated!</h4>
                                <p className="text-muted-premium mb-4">
                                    Your password has been reset successfully.
                                    Redirecting you to the login page...
                                </p>
                                <Link to="/login" className="btn btn-primary w-100 py-3 mb-4 btn-premium-auth">
                                    Login Now
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .auth-page {
                    background: #0f172a;
                    min-height: 100vh;
                    position: relative;
                    padding-top: 100px;
                    display: flex;
                    align-items: center;
                    color: white;
                }

                .auth-flex-center {
                    display: flex;
                    justify-content: center;
                    width: 100%;
                }

                .auth-card-premium {
                    width: 100%;
                    max-width: 480px;
                    padding: 3.5rem;
                    position: relative;
                    overflow: hidden;
                    z-index: 10;
                }

                .brand-logo-glow {
                    width: 64px;
                    height: 64px;
                    background: var(--premium-gradient);
                    border-radius: 18px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto;
                    font-size: 1.75rem;
                    color: white;
                    box-shadow: 0 0 30px rgba(124, 77, 255, 0.4);
                }

                .icon-circle {
                    width: 80px;
                    height: 80px;
                    background: rgba(0, 229, 255, 0.1);
                    border: 1px solid var(--secondary-color);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto;
                    font-size: 2.5rem;
                    color: var(--secondary-color);
                }

                .icon-circle.success {
                    color: #10b981;
                    border-color: #10b981;
                    background: rgba(16, 185, 129, 0.1);
                }

                .hero-title-sm {
                    font-size: 2rem;
                    font-family: 'Outfit', sans-serif;
                }

                .text-muted-premium {
                    color: #94a3b8;
                    font-size: 0.95rem;
                }

                .premium-label {
                    display: block;
                    font-size: 0.85rem;
                    font-weight: 600;
                    color: #ccd6f6;
                    margin-bottom: 0.75rem;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .premium-input-field {
                    width: 100%;
                    background: rgba(15, 23, 42, 0.6);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 1rem 1.25rem;
                    border-radius: 12px;
                    color: white;
                    font-size: 1rem;
                    transition: all 0.3s;
                }

                .premium-input-field:focus {
                    outline: none;
                    border-color: var(--primary-color);
                    background: rgba(15, 23, 42, 0.8);
                    box-shadow: 0 0 0 4px rgba(124, 77, 255, 0.1);
                }

                .btn-premium-auth {
                    font-size: 1.1rem;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                }

                @media (max-width: 640px) {
                    .auth-card-premium {
                        padding: 2.5rem 1.5rem;
                        background: transparent;
                        border: none;
                        backdrop-filter: none;
                    }
                }
            `}</style>
        </div>
    );
};

export default ResetPassword;
