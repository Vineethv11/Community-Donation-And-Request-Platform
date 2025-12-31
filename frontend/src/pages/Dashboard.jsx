import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import {
    FaHandHoldingHeart,
    FaCoins,
    FaHistory,
    FaTrophy,
    FaArrowRight,
    FaUserCircle,
    FaHeart
} from 'react-icons/fa';

const Dashboard = () => {
    const [donations, setDonations] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [donationRes, userRes] = await Promise.all([
                    api.get('/donations/my-donations'),
                    api.get('/auth/me').catch(() => ({ data: { name: 'Donor' } }))
                ]);
                setDonations(donationRes.data);
                if (userRes && userRes.data) setUser(userRes.data);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    // Stat Calculations
    const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
    const donationCount = donations.length;
    const averageDonation = donationCount > 0 ? (totalAmount / donationCount).toFixed(0) : 0;

    if (loading) {
        return <div className="loading-screen">Loading your impact...</div>;
    }

    return (
        <div className="dashboard-page animate-fade-in">
            <div className="dashboard-glow-top"></div>

            <div className="container-premium py-5">
                {/* Header Section */}
                <header className="dashboard-header mb-5 d-flex justify-content-between align-items-center">
                    <div>
                        <h4 className="text-secondary-premium mb-1">Welcome Back,</h4>
                        <h1 className="hero-title-sm mb-0">{user?.name || 'Kind Donor'}</h1>
                        <p className="text-muted-premium mt-2">Together, we're making a world of difference.</p>
                    </div>
                    <div className="user-profile-icon">
                        <FaUserCircle size={64} />
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="row g-4 mb-5">
                    <div className="col-lg-4 col-md-6">
                        <div className="stat-card-premium glass-morphism">
                            <div className="stat-icon-box bg-purple-glow">
                                <FaCoins />
                            </div>
                            <div className="stat-info">
                                <h3>₹{totalAmount.toLocaleString()}</h3>
                                <p>Total Contributed</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="stat-card-premium glass-morphism">
                            <div className="stat-icon-box bg-emerald-glow">
                                <FaHistory />
                            </div>
                            <div className="stat-info">
                                <h3>{donationCount}</h3>
                                <p>Donations Made</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-12">
                        <div className="stat-card-premium glass-morphism">
                            <div className="stat-icon-box bg-amber-glow">
                                <FaTrophy />
                            </div>
                            <div className="stat-info">
                                <h3>₹{averageDonation}</h3>
                                <p>Average Gift</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="row">
                    <div className="col-12">
                        <div className="history-section-premium glass-morphism p-4 p-md-5">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h3 className="mb-0 d-flex align-items-center">
                                    <FaHistory className="me-3 text-primary-premium" />
                                    Donation History
                                </h3>
                                <div className="history-badges">
                                    <span className="premium-badge">Recent Activity</span>
                                </div>
                            </div>

                            <div className="donation-list-premium">
                                {donations.length === 0 ? (
                                    <div className="empty-state text-center py-5">
                                        <div className="empty-icon mb-3">
                                            <FaHandHoldingHeart size={48} />
                                        </div>
                                        <h4>No donations yet</h4>
                                        <p className="text-muted-premium">Start your journey of kindness today.</p>
                                        <button className="btn btn-primary-premium mt-3">Start Donating</button>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table table-premium">
                                            <thead>
                                                <tr>
                                                    <th>Cause</th>
                                                    <th>Date</th>
                                                    <th className="text-end">Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {donations.map((donation) => (
                                                    <tr key={donation._id} className="donation-row">
                                                        <td className="cause-cell">
                                                            <div className="d-flex align-items-center">
                                                                <div className="cause-icon me-3">
                                                                    <FaHeart />
                                                                </div>
                                                                <div>
                                                                    <span className="fw-bold d-block">{donation.fundraiser?.title || 'Kind Donation'}</span>
                                                                    <span className="text-muted-premium small">#{donation.transactionId?.slice(-6) || donation._id.slice(-6).toUpperCase()}</span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="date-cell">
                                                            {new Date(donation.date).toLocaleDateString('en-IN', {
                                                                day: 'numeric',
                                                                month: 'short',
                                                                year: 'numeric'
                                                            })}
                                                        </td>
                                                        <td className="amount-cell text-end">
                                                            <span className="amount-badge">₹{donation.amount}</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .dashboard-page {
                    background: #0f172a;
                    min-height: 100vh;
                    color: white;
                    position: relative;
                    overflow: hidden;
                    padding-top: 80px;
                }

                .dashboard-glow-top {
                    position: absolute;
                    top: 0;
                    right: 0;
                    width: 600px;
                    height: 600px;
                    background: radial-gradient(circle, rgba(124, 77, 255, 0.1) 0%, transparent 70%);
                    pointer-events: none;
                }

                .hero-title-sm {
                    font-family: 'Outfit', sans-serif;
                    font-size: 2.5rem;
                    background: linear-gradient(to right, #fff, #94a3b8);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .text-secondary-premium {
                    color: var(--secondary-color);
                    font-weight: 600;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    font-size: 0.85rem;
                }

                .stat-card-premium {
                    padding: 2rem;
                    display: flex;
                    align-items: center;
                    border-radius: 20px;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .stat-card-premium:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.1);
                    border-color: rgba(255, 255, 255, 0.2);
                }

                .stat-icon-box {
                    width: 60px;
                    height: 60px;
                    border-radius: 15px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                    margin-right: 1.5rem;
                    flex-shrink: 0;
                }

                .bg-purple-glow {
                    background: rgba(124, 77, 255, 0.2);
                    color: #7c4dff;
                    border: 1px solid rgba(124, 77, 255, 0.3);
                }

                .bg-emerald-glow {
                    background: rgba(16, 185, 129, 0.2);
                    color: #10b981;
                    border: 1px solid rgba(16, 185, 129, 0.3);
                }

                .bg-amber-glow {
                    background: rgba(245, 158, 11, 0.2);
                    color: #f59e0b;
                    border: 1px solid rgba(245, 158, 11, 0.3);
                }

                .stat-info h3 {
                    margin: 0;
                    font-size: 1.75rem;
                    font-weight: 700;
                    font-family: 'Outfit', sans-serif;
                }

                .stat-info p {
                    margin: 0;
                    color: #94a3b8;
                    font-size: 0.9rem;
                }

                .history-section-premium {
                    border-radius: 24px;
                }

                .table-premium {
                    color: white;
                    margin-bottom: 0;
                }

                .table-premium thead th {
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    color: #94a3b8;
                    font-weight: 600;
                    text-transform: uppercase;
                    font-size: 0.75rem;
                    letter-spacing: 0.1em;
                    padding: 1rem;
                }

                .donation-row {
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    transition: background 0.2s;
                }

                .donation-row:last-child {
                    border-bottom: none;
                }

                .donation-row:hover {
                    background: rgba(255, 255, 255, 0.03);
                }

                .donation-row td {
                    padding: 1.25rem 1rem;
                    vertical-align: middle;
                    border: none;
                }

                .cause-icon {
                    width: 40px;
                    height: 40px;
                    background: rgba(124, 77, 255, 0.1);
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #7c4dff;
                }

                .amount-badge {
                    background: rgba(16, 185, 129, 0.15);
                    color: #10b981;
                    padding: 0.5rem 1rem;
                    border-radius: 30px;
                    font-weight: 700;
                    font-size: 0.95rem;
                    border: 1px solid rgba(16, 185, 129, 0.2);
                }

                .loading-screen {
                    min-height: 100vh;
                    background: #0f172a;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 1.2rem;
                    font-family: 'Outfit', sans-serif;
                }

                .premium-badge {
                    background: rgba(124, 77, 255, 0.1);
                    color: #7c4dff;
                    padding: 0.4rem 1rem;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    border: 1px solid rgba(124, 77, 255, 0.2);
                }

                @media (max-width: 768px) {
                    .hero-title-sm {
                        font-size: 2rem;
                    }
                    .stat-card-premium {
                        padding: 1.5rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default Dashboard;
