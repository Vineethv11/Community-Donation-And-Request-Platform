import React, { useState } from 'react';
import api from '../utils/api';
import { useNavigate, Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user || { name: 'User' })); // Mock user if not returned
            navigate('/dashboard');
            window.location.reload();
        } catch (err) {
            alert(err.response?.data?.msg || 'Login Failed');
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
                            <h2 className="hero-title-sm mb-2">Welcome Back</h2>
                            <p className="text-muted-premium">Enter your credentials to access your account</p>
                        </div>

                        <form onSubmit={handleSubmit} className="premium-form">
                            <div className="premium-field mb-4">
                                <label className="premium-label">Email Address</label>
                                <div className="premium-input-wrapper">
                                    <input
                                        type="email"
                                        name="email"
                                        className="premium-input-field"
                                        placeholder="name@example.com"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="premium-field mb-5">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <label className="premium-label mb-0">Password</label>
                                    <Link to="/forgot-password" style={{ fontSize: '0.8rem', color: 'var(--secondary-color)', textDecoration: 'none' }}>
                                        Forgot Password?
                                    </Link>
                                </div>
                                <div className="premium-input-wrapper">
                                    <input
                                        type="password"
                                        name="password"
                                        className="premium-input-field"
                                        placeholder="••••••••"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary w-100 py-3 mb-4 btn-premium-auth">
                                Sign In
                            </button>

                            <p className="auth-footer text-center">
                                New to KindRaise? <Link to="/register" className="accent-link">Create Account</Link>
                            </p>
                        </form>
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

export default Login;
