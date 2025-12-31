import React, { useEffect, useState } from 'react';
import axios from 'axios';
import api from '../utils/api';
import { Link } from 'react-router-dom';
import { FaHeart, FaHandHoldingHeart, FaUsers, FaArrowRight, FaChartLine, FaShieldAlt } from 'react-icons/fa';

const Home = () => {
    const [fundraisers, setFundraisers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFundraisers = async () => {
            try {
                const res = await api.get('/fundraisers');
                setFundraisers(res.data);
            } catch (err) {
                console.error("Error loading fundraisers", err);
            } finally {
                setLoading(false);
            }
        };
        fetchFundraisers();
    }, []);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-bg-glow"></div>
                <div className="container-premium hero-container">
                    <div className="hero-content animate-fade-in">
                        <div className="hero-badge">
                            <span className="badge-dot"></span>
                            Trusted by 10k+ donors
                        </div>
                        <h1 className="hero-title">
                            Empower Change Through <br />
                            <span className="text-gradient">KindRaise</span>
                        </h1>
                        <p className="hero-description">
                            Join a global community dedicated to making a real impact.
                            Start a fundraiser or support causes that matter to you with absolute transparency.
                        </p>
                        <div className="hero-actions">
                            <Link to={localStorage.getItem('token') ? "/create-fundraiser" : "/register"} className="btn btn-primary">
                                Start Fundraising <FaArrowRight />
                            </Link>
                            <Link to="#explore" className="btn btn-outline">
                                Explore Causes
                            </Link>
                        </div>
                        <div className="hero-stats-mini">
                            <div className="mini-stat">
                                <span className="stat-val">₹50L+</span>
                                <span className="stat-label">Raised</span>
                            </div>
                            <div className="mini-stat-divider"></div>
                            <div className="mini-stat">
                                <span className="stat-val">1.2k+</span>
                                <span className="stat-label">Campaigns</span>
                            </div>
                            <div className="mini-stat-divider"></div>
                            <div className="mini-stat">
                                <span className="stat-val">98%</span>
                                <span className="stat-label">Success Rate</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="visual-card-wrapper">
                            <div className="glass-morphism visual-card main-card">
                                <div className="card-header">
                                    <div className="user-icon">VV</div>
                                    <div>
                                        <div className="card-title-sm">Education for All</div>
                                        <div className="card-sub-sm">by Vineeth V</div>
                                    </div>
                                </div>
                                <div className="card-progress-circle">
                                    <svg viewBox="0 0 36 36" className="circular-chart">
                                        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                        <path className="circle" strokeDasharray="75, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                        <text x="18" y="20.35" className="percentage">75%</text>
                                    </svg>
                                </div>
                                <div className="card-footer-sm">
                                    <span>₹7.5k raised</span>
                                    <span>Goal: ₹10k</span>
                                </div>
                            </div>
                            <div className="glass-morphism visual-card floating-card-1">
                                <FaShieldAlt className="floating-icon" />
                                <span>Verified Cause</span>
                            </div>
                            <div className="glass-morphism visual-card floating-card-2">
                                <FaChartLine className="floating-icon" />
                                <span>Trending</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section id="explore" className="featured-section">
                <div className="container-premium">
                    <div className="section-header">
                        <div>
                            <h2 className="section-title">Active Fundraisers</h2>
                            <p className="section-sub">Support these live campaigns and make an impact today.</p>
                        </div>
                        <Link to="/explore" className="btn btn-outline btn-sm">View All Campaigns</Link>
                    </div>

                    {loading ? (
                        <div className="loading-container">
                            <div className="loader"></div>
                            <p>Discovering amazing causes...</p>
                        </div>
                    ) : (
                        <div className="fundraiser-grid">
                            {fundraisers.length > 0 ? (
                                fundraisers.map((fundraiser, index) => (
                                    <div
                                        key={fundraiser._id}
                                        className="fundraiser-card-premium animate-fade-in"
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <div className="card-img-wrapper">
                                            <img src={fundraiser.image || 'https://images.unsplash.com/photo-1635327918868-b3917d0571c3?w=800&auto=format&fit=crop'} alt={fundraiser.title} />
                                            <div className="category-tag">Urgent</div>
                                        </div>
                                        <div className="card-body-premium">
                                            <h3 className="fundraiser-title">{fundraiser.title}</h3>
                                            <p className="fundraiser-desc">
                                                {fundraiser.description ? fundraiser.description.substring(0, 85) + '...' : 'Supporting this noble cause to make a difference in lives.'}
                                            </p>
                                            <div className="progress-section">
                                                <div className="progress-info">
                                                    <span>{Math.round(((fundraiser.collectedAmount || 0) / fundraiser.targetAmount) * 100)}% Funded</span>
                                                    <span>₹{fundraiser.collectedAmount || 0} / ₹{fundraiser.targetAmount}</span>
                                                </div>
                                                <div className="progress-bar-premium">
                                                    <div className="progress-fill-premium" style={{ width: `${Math.min(((fundraiser.collectedAmount || 0) / fundraiser.targetAmount) * 100, 100)}%` }}></div>
                                                </div>
                                            </div>
                                            <Link to={`/fundraiser/${fundraiser._id}`} className="btn btn-primary w-100">
                                                Support Now
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state glass-morphism">
                                    <h3>No active fundraisers found</h3>
                                    <p>Be the change-maker and start the first campaign.</p>
                                    <Link to="/create-fundraiser" className="btn btn-primary mt-4">Create Fundraiser</Link>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>

            <style>{`
                .home-page {
                    overflow-x: hidden;
                    background: #0f172a;
                }

                /* Hero Section */
                .hero-section {
                    position: relative;
                    padding: 8rem 0 6rem;
                    min-height: 90vh;
                    display: flex;
                    align-items: center;
                }

                .hero-bg-glow {
                    position: absolute;
                    top: -10%;
                    right: -10%;
                    width: 60%;
                    height: 80%;
                    background: radial-gradient(circle, rgba(124, 77, 255, 0.15) 0%, rgba(15, 23, 42, 0) 70%);
                    z-index: 0;
                    pointer-events: none;
                }

                .hero-container {
                    display: grid;
                    grid-template-columns: 1.2fr 0.8fr;
                    gap: 4rem;
                    align-items: center;
                    position: relative;
                    z-index: 1;
                }

                .hero-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: rgba(124, 77, 255, 0.1);
                    border: 1px solid rgba(124, 77, 255, 0.2);
                    padding: 0.5rem 1rem;
                    border-radius: 100px;
                    font-size: 0.85rem;
                    font-weight: 500;
                    color: #a29bfe;
                    margin-bottom: 2rem;
                }

                .badge-dot {
                    width: 8px;
                    height: 8px;
                    background: var(--secondary-color);
                    border-radius: 50%;
                    box-shadow: 0 0 10px var(--secondary-color);
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 229, 255, 0.7); }
                    70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(0, 229, 255, 0); }
                    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 229, 255, 0); }
                }

                .hero-title {
                    font-size: 4.5rem;
                    line-height: 1.1;
                    margin-bottom: 1.5rem;
                    letter-spacing: -0.02em;
                }

                .hero-description {
                    font-size: 1.25rem;
                    color: #94a3b8;
                    margin-bottom: 3rem;
                    max-width: 600px;
                }

                .hero-actions {
                    display: flex;
                    gap: 1.5rem;
                    margin-bottom: 4rem;
                }

                .hero-stats-mini {
                    display: flex;
                    gap: 3rem;
                    align-items: center;
                }

                .mini-stat {
                    display: flex;
                    flex-direction: column;
                }

                .stat-val {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: white;
                }

                .stat-label {
                    font-size: 0.85rem;
                    color: #64748b;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .mini-stat-divider {
                    width: 1px;
                    height: 40px;
                    background: rgba(255, 255, 255, 0.1);
                }

                /* Visual Part */
                .hero-visual {
                    display: flex;
                    justify-content: center;
                    position: relative;
                }

                .visual-card-wrapper {
                    position: relative;
                    width: 100%;
                    max-width: 400px;
                }

                .visual-card {
                    padding: 1.5rem;
                    position: relative;
                    z-index: 2;
                }

                .main-card {
                    width: 100%;
                    aspect-ratio: 1/1.1;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }

                .card-header {
                    display: flex;
                    gap: 1rem;
                    align-items: center;
                }

                .user-icon {
                    width: 40px;
                    height: 40px;
                    background: var(--premium-gradient);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                    font-size: 0.8rem;
                }

                .card-title-sm { font-weight: 600; font-size: 1.1rem; }
                .card-sub-sm { font-size: 0.8rem; color: #94a3b8; }

                .circular-chart {
                    display: block;
                    margin: 2rem auto;
                    max-width: 150px;
                    max-height: 150px;
                }

                .circle-bg {
                    fill: none;
                    stroke: rgba(255, 255, 255, 0.05);
                    stroke-width: 2.8;
                }

                .circle {
                    fill: none;
                    stroke-width: 2.8;
                    stroke-linecap: round;
                    stroke: var(--secondary-color);
                    animation: progress 2s ease-out forwards;
                }

                @keyframes progress {
                    0% { stroke-dasharray: 0 100; }
                }

                .percentage {
                    fill: white;
                    font-family: 'Outfit';
                    font-size: 0.5rem;
                    text-anchor: middle;
                    font-weight: 700;
                }

                .card-footer-sm {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.85rem;
                    color: #94a3b8;
                }

                .floating-card-1 {
                    position: absolute;
                    top: -20px;
                    right: -30px;
                    padding: 0.75rem 1.25rem;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    font-size: 0.9rem;
                    white-space: nowrap;
                    animation: float 4s ease-in-out infinite;
                }

                .floating-card-2 {
                    position: absolute;
                    bottom: 40px;
                    left: -40px;
                    padding: 0.75rem 1.25rem;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    font-size: 0.9rem;
                    white-space: nowrap;
                    animation: float 5s ease-in-out infinite;
                    animation-delay: 1s;
                }

                .floating-icon {
                    color: var(--secondary-color);
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-15px); }
                }

                /* Featured Causes Section */
                .featured-section {
                    padding: 8rem 0;
                    background: #0f172a;
                    position: relative;
                }

                .section-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                    margin-bottom: 4rem;
                }

                .section-title { font-size: 2.5rem; margin-bottom: 0.5rem; }
                .section-sub { color: #94a3b8; font-size: 1.1rem; }

                .fundraiser-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
                    gap: 2.5rem;
                }

                .fundraiser-card-premium {
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 24px;
                    overflow: hidden;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .fundraiser-card-premium:hover {
                    transform: translateY(-12px);
                    border-color: rgba(124, 77, 255, 0.3);
                    background: rgba(255, 255, 255, 0.05);
                    box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.5);
                }

                .card-img-wrapper {
                    position: relative;
                    height: 220px;
                    overflow: hidden;
                }

                .card-img-wrapper img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.5s ease;
                }

                .fundraiser-card-premium:hover .card-img-wrapper img {
                    transform: scale(1.1);
                }

                .category-tag {
                    position: absolute;
                    top: 1.5rem;
                    left: 1.5rem;
                    background: rgba(15, 23, 42, 0.7);
                    backdrop-filter: blur(8px);
                    padding: 0.4rem 1rem;
                    border-radius: 100px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: var(--secondary-color);
                    border: 1px solid rgba(0, 229, 255, 0.2);
                }

                .card-body-premium {
                    padding: 2rem;
                }

                .fundraiser-title {
                    font-size: 1.4rem;
                    margin-bottom: 1rem;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    height: 3.4rem;
                }

                .fundraiser-desc {
                    color: #94a3b8;
                    font-size: 0.95rem;
                    margin-bottom: 2rem;
                    height: 3rem;
                }

                .progress-section {
                    margin-bottom: 2rem;
                }

                .progress-info {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.85rem;
                    font-weight: 500;
                    margin-bottom: 0.75rem;
                }

                .progress-bar-premium {
                    height: 8px;
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 100px;
                    overflow: hidden;
                }

                .progress-fill-premium {
                    height: 100%;
                    background: var(--premium-gradient);
                    border-radius: 100px;
                }

                /* Responsive */
                @media (max-width: 1024px) {
                    .hero-container {
                        grid-template-columns: 1fr;
                        text-align: center;
                        gap: 6rem;
                    }
                    .hero-description { margin-left: auto; margin-right: auto; }
                    .hero-actions { justify-content: center; }
                    .hero-stats-mini { justify-content: center; }
                    .hero-title { font-size: 3.5rem; }
                }

                @media (max-width: 640px) {
                    .hero-title { font-size: 2.8rem; }
                    .hero-actions { flex-direction: column; }
                    .hero-stats-mini { flex-wrap: wrap; gap: 1.5rem; }
                    .section-header { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
                }

                .loading-container {
                    text-align: center;
                    padding: 4rem;
                    color: #94a3b8;
                }

                .loader {
                    width: 40px;
                    height: 40px;
                    border: 3px solid rgba(124, 77, 255, 0.1);
                    border-radius: 50%;
                    border-top-color: var(--primary-color);
                    animation: spin 1s linear infinite;
                    margin: 0 auto 1.5rem;
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }

                .empty-state {
                    grid-column: 1 / -1;
                    padding: 5rem;
                    text-align: center;
                }
            `}</style>
        </div>
    );
};

export default Home;
