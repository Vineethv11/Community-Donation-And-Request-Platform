import React, { useState } from 'react';
import api from '../utils/api';
import { useNavigate, Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'donor' });
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', formData);
            navigate('/login');
        } catch (err) {
            alert(err.response?.data?.msg || 'Registration Failed');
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
                            <h2 className="hero-title-sm mb-2">Create Account</h2>
                            <p className="text-muted-premium">Join the community of collective kindness</p>
                        </div>

                        <form onSubmit={handleSubmit} className="premium-form">
                            <div className="premium-field mb-4">
                                <label className="premium-label">Full Name</label>
                                <div className="premium-input-wrapper">
                                    <input
                                        type="text"
                                        name="name"
                                        className="premium-input-field"
                                        placeholder="John Doe"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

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

                            <div className="premium-field mb-4">
                                <label className="premium-label">Password</label>
                                <div className="premium-input-wrapper">
                                    <input
                                        type="password"
                                        name="password"
                                        className="premium-input-field"
                                        placeholder="Create a strong password"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="premium-field mb-5">
                                <label className="premium-label">Role</label>
                                <div className="premium-input-wrapper">
                                    <select name="role" className="premium-input-field" onChange={handleChange}>
                                        <option value="donor">Make a Donation</option>
                                        <option value="beneficiary">Start a Campaign</option>
                                    </select>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary w-100 py-3 mb-4 btn-premium-auth">
                                Get Started
                            </button>

                            <p className="auth-footer text-center">
                                Already joined KindRaise? <Link to="/login" className="accent-link">Sign In</Link>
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
                    padding-bottom: 50px;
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
                    max-width: 520px;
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

export default Register;
