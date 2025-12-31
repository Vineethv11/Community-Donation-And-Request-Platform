import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="kindraise-footer">
            <div className="footer-glow"></div>
            <div className="container-premium">
                <div className="footer-grid">
                    {/* Brand Section */}
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <div className="logo-icon">
                                <FaHeart />
                            </div>
                            <span>KindRaise</span>
                        </Link>
                        <p className="footer-desc">
                            KindRaise is a collective kindness platform dedicated to helping people raise funds for causes that matter most. Join our community and make a real difference today.
                        </p>
                        <div className="footer-socials">
                            <a href="#" aria-label="Facebook"><FaFacebook /></a>
                            <a href="#" aria-label="Twitter"><FaTwitter /></a>
                            <a href="#" aria-label="Instagram"><FaInstagram /></a>
                            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/create-fundraiser">Start Fundraising</Link></li>
                            <li><Link to="/dashboard">My Dashboard</Link></li>
                            <li><Link to="/login">Login</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-contact">
                        <h4>Get in Touch</h4>
                        <ul>
                            <li><FaMapMarkerAlt className="me-2" /> 123 Kindness Way, Global City</li>
                            <li><FaEnvelope className="me-2" /> support@kindraise.org</li>
                            <li><FaPhone className="me-2" /> +1 (555) 123-4567</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} KindRaise. All rights reserved. Together, we rise.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
