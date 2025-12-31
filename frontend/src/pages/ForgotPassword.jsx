import React, { useState } from 'react';
import api from '../utils/api';
import { Link } from 'react-router-dom';
import { FaHeart, FaArrowLeft, FaEnvelope } from 'react-icons/fa';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');
        try {
            await api.post('/auth/forgot-password', { email });
            setMessage('A reset link has been sent to your email address.');
        } catch (err) {
            setError(err.response?.data?.msg || 'Something went wrong. Please check your SMTP settings.');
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
                            <h2 className="hero-title-sm mb-2">Reset Password</h2>
                            <p className="text-muted-premium">Enter your email to receive recovery instructions</p>
                        </div>

                        {!message ? (
                            <form onSubmit={handleSubmit} className="premium-form">
                                <div className="premium-field mb-5">
                                    <label className="premium-label">Email Address</label>
                                    <div className="premium-input-wrapper">
                                        <input
                                            type="email"
                                            className="premium-input-field"
                                            placeholder="your@email.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary w-100 py-3 mb-4 btn-premium-auth" disabled={loading}>
                                    {loading ? 'Processing...' : 'Send Reset Link'}
                                </button>

                                {error && <div className="alert alert-danger bg-danger text-white border-0 mb-4">{error}</div>}

                                <p className="auth-footer text-center">
                                    <Link to="/login" className="accent-link d-inline-flex align-items-center gap-2">
                                        <FaArrowLeft style={{ fontSize: '0.8rem' }} /> Back to Sign In
                                    </Link>
                                </p>
                            </form>
                        ) : (
                            <div className="success-box text-center">
                                <div className="icon-circle mb-4">
                                    <FaEnvelope />
                                </div>
                                <h4 className="mb-3">Check Your Email!</h4>
                                <p className="text-muted-premium mb-4">
                                    A reset link and a **6-digit OTP** have been sent to your email address.
                                    You can click the link in the email or enter the OTP manually.
                                </p>
                                <div className="d-grid gap-3 mb-4">
                                    <Link to="/reset-password" style={{ background: 'var(--premium-gradient)', border: 'none' }} className="btn btn-primary py-3 fw-bold">
                                        Enter OTP Manually
                                    </Link>
                                    <Link to="/login" className="btn btn-outline-premium py-3">
                                        Return to Login
                                    </Link>
                                </div>
                                <div className="alert alert-info bg-info-subtle border-0 text-dark-emphasis p-3 mb-4 text-start" style={{ fontSize: '0.85rem' }}>
                                    <strong>Note:</strong> If you don't see the email, please check your spam folder or verify your SMTP settings in the `.env` file.
                                </div>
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
                    font-size: 2rem;
                    color: var(--secondary-color);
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

                .auth-footer {
                    font-size: 0.95rem;
                    color: #94a3b8;
                }

                .accent-link {
                    color: var(--secondary-color);
                    text-decoration: none;
                    font-weight: 600;
                    transition: all 0.2s;
                }

                .accent-link:hover {
                    color: white;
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

export default ForgotPassword;
