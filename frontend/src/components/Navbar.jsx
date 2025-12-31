import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar glass sticky-top">
            <div className="container-premium navbar-container">
                <Link to="/" className="navbar-brand">
                    <div className="brand-logo">
                        <FaHeart className="brand-icon" />
                    </div>
                    <span className="brand-name">Kind<span className="text-gradient">Raise</span></span>
                </Link>

                <div className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <FaTimes /> : <FaBars />}
                </div>

                <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                    <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>

                    {!token ? (
                        <>
                            <Link to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>Login</Link>
                            <Link to="/register" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>
                                Join Community
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/dashboard" className="nav-link" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="nav-link" onClick={() => setIsMenuOpen(false)}>Admin</Link>
                            )}
                            <div className="user-menu">
                                <span className="user-name">
                                    <FaUser className="me-2" />
                                    {user.name}
                                </span>
                                <button onClick={handleLogout} className="btn-logout">
                                    <FaSignOutAlt />
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <style>{`
                .navbar {
                    padding: 1.25rem 0;
                    background: rgba(15, 23, 42, 0.8) !important;
                    backdrop-filter: blur(12px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }
                
                .navbar-container {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .navbar-brand {
                    font-size: 1.75rem;
                    font-weight: 800;
                    color: white;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    text-decoration: none;
                    font-family: 'Outfit', sans-serif;
                }

                .brand-logo {
                    background: var(--premium-gradient);
                    color: white;
                    width: 42px;
                    height: 42px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.25rem;
                    box-shadow: 0 8px 16px -4px rgba(124, 77, 255, 0.4);
                }

                .brand-name {
                    letter-spacing: -0.02em;
                }

                .navbar-links {
                    display: flex;
                    align-items: center;
                    gap: 2.5rem;
                }

                .nav-link {
                    color: #94a3b8;
                    font-weight: 600;
                    font-size: 0.95rem;
                    transition: all 0.2s ease;
                    text-decoration: none;
                }

                .nav-link:hover {
                    color: white;
                }

                .btn-logout {
                    background: rgba(239, 68, 68, 0.1);
                    border: 1px solid rgba(239, 68, 68, 0.2);
                    color: #ef4444;
                    cursor: pointer;
                    padding: 0.5rem;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s;
                }

                .btn-logout:hover {
                    background: #ef4444;
                    color: white;
                }
                
                .user-menu {
                    display: flex;
                    align-items: center;
                    gap: 1.25rem;
                    margin-left: 1rem;
                }
                
                .user-name {
                    font-weight: 600;
                    font-size: 0.9rem;
                    color: #e2e8f0;
                }

                .mobile-toggle {
                    display: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: white;
                }

                @media (max-width: 991px) {
                    .mobile-toggle { display: block; }
                    .navbar-links {
                        position: fixed;
                        top: 80px;
                        left: 0;
                        right: 0;
                        background: #0f172a;
                        flex-direction: column;
                        padding: 3rem 2rem;
                        gap: 2rem;
                        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                        transform: translateY(-150%);
                        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                        z-index: 999;
                        height: calc(100vh - 80px);
                    }
                    .navbar-links.active { transform: translateY(0); }
                    .user-menu { margin-left: 0; flex-direction: column; align-items: center; width: 100%; border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 2rem; }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
