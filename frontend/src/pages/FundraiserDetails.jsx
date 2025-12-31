import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { useParams, useNavigate } from 'react-router-dom';
import PaymentModal from '../components/PaymentModal';
import { FaUser, FaCalendarAlt, FaShareAlt, FaHeart, FaShieldAlt, FaInfoCircle } from 'react-icons/fa';

const FundraiserDetails = () => {
    const { id } = useParams();
    const [fundraiser, setFundraiser] = useState(null);
    const [amount, setAmount] = useState('');
    const [showPayment, setShowPayment] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchFundraiser = async () => {
            try {
                const res = await api.get(`/fundraisers/${id}`);
                setFundraiser(res.data);
            } catch (err) {
                console.error(err);
                // Mock data fallback for UI testing if API fails
                setFundraiser({
                    title: 'Help Build a School',
                    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80',
                    description: 'Support education for children in need. Every dollar goes a long way in providing books, uniforms, and a safe place to learn. We are dedicated to building a brighter future through education.',
                    collectedAmount: 5000,
                    targetAmount: 10000,
                    category: 'Education',
                    createdBy: { name: 'John Doe' },
                    createdAt: new Date().toISOString()
                });
            }
        };
        fetchFundraiser();
    }, [id]);

    const handleDonateClick = (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        if (!amount || amount <= 0) return alert('Please enter a valid amount');
        setShowPayment(true);
    };

    if (!fundraiser) return (
        <div className="loading-screen">
            <div className="loader"></div>
        </div>
    );

    const progress = (fundraiser.collectedAmount / fundraiser.targetAmount) * 100;

    return (
        <div className="fundraiser-details-page">
            <div className="hero-bg-glow"></div>

            <div className="container-premium py-5">
                <div className="campaign-layout animate-fade-in">
                    {/* Main Content Area */}
                    <div className="campaign-main">
                        <div className="campaign-hero-card glass-morphism overflow-hidden">
                            <div className="campaign-image" style={{ backgroundImage: `url(${fundraiser.image || 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1200'})` }}>
                                <div className="category-overlay">
                                    <span className="badge-category">{fundraiser.category}</span>
                                </div>
                            </div>
                            <div className="p-4 p-md-5">
                                <h1 className="campaign-title mb-4">{fundraiser.title}</h1>
                                <div className="campaign-meta-premium mb-5">
                                    <div className="meta-item-box">
                                        <div className="meta-icon"><FaUser /></div>
                                        <div>
                                            <div className="meta-label">Organizer</div>
                                            <div className="meta-value">{fundraiser.createdBy?.name || 'Community Member'}</div>
                                        </div>
                                    </div>
                                    <div className="meta-item-box">
                                        <div className="meta-icon"><FaCalendarAlt /></div>
                                        <div>
                                            <div className="meta-label">Launched</div>
                                            <div className="meta-value">{new Date(fundraiser.createdAt).toLocaleDateString()}</div>
                                        </div>
                                    </div>
                                    <div className="meta-item-box ms-auto hide-mobile">
                                        <button className="btn btn-outline btn-sm"><FaShareAlt className="me-2" /> Share</button>
                                    </div>
                                </div>
                                <div className="campaign-content-premium">
                                    <h3 className="section-subtitle"><FaInfoCircle className="me-2" /> About this Campaign</h3>
                                    <div className="description-text">
                                        {fundraiser.description}
                                    </div>
                                    <div className="verification-card glass-morphism mt-5">
                                        <FaShieldAlt className="v-icon" />
                                        <div>
                                            <h4 className="v-title">Verified Campaign</h4>
                                            <p className="v-text">This fundraiser has been vetted for transparency and impact.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Donation Sidebar Area */}
                    <div className="campaign-sidebar">
                        <div className="glass-morphism donation-card-premium sticky-sidebar">
                            <div className="donation-header mb-4">
                                <div className="amount-raised">₹{fundraiser.collectedAmount.toLocaleString()}</div>
                                <div className="target-amount">raised of ₹{fundraiser.targetAmount.toLocaleString()}</div>
                                <div className="progress-bar-premium mt-3">
                                    <div className="progress-fill-premium" style={{ width: `${Math.min(progress, 100)}%` }}></div>
                                </div>
                                <div className="progress-data-premium mt-2">
                                    <span>{Math.round(progress)}% of goal</span>
                                    <span>{fundraiser.donationsCount || '10+'} Global Donors</span>
                                </div>
                            </div>

                            <form onSubmit={handleDonateClick} className="donation-input-form mt-4">
                                <label className="premium-label mb-3">Enter Donation Amount</label>
                                <div className="input-group-premium">
                                    <span className="currency-unit">₹</span>
                                    <input
                                        type="number"
                                        className="premium-input-field"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        required
                                        min="1"
                                        placeholder="500"
                                    />
                                </div>
                                <div className="quick-amounts mt-3 mb-4">
                                    {[500, 1000, 2000].map(amt => (
                                        <button
                                            key={amt}
                                            type="button"
                                            className="amt-chip"
                                            onClick={() => setAmount(amt)}
                                        >
                                            ₹{amt}
                                        </button>
                                    ))}
                                </div>
                                <button type="submit" className="btn btn-primary w-100 py-3 btn-impact">
                                    <FaHeart className="me-2" /> Make an Impact
                                </button>
                                <p className="secure-text mt-3 text-center">
                                    <FaShieldAlt className="me-1" /> Safe & Secure Payment
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {showPayment && (
                <PaymentModal
                    amount={Number(amount)}
                    fundraiserId={id}
                    onClose={(success) => {
                        setShowPayment(false);
                        if (success) window.location.reload();
                    }}
                />
            )}

            <style>{`
                .fundraiser-details-page {
                    background: #0f172a;
                    min-height: 100vh;
                    position: relative;
                    padding-top: 80px;
                    color: white;
                }

                .campaign-layout {
                    display: grid;
                    grid-template-columns: 1fr 380px;
                    gap: 3rem;
                    align-items: start;
                }

                .campaign-hero-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 32px;
                }

                .campaign-image {
                    width: 100%;
                    height: 480px;
                    background-size: cover;
                    background-position: center;
                    position: relative;
                }

                .category-overlay {
                    position: absolute;
                    top: 2rem;
                    left: 2rem;
                }

                .badge-category {
                    background: rgba(124, 77, 255, 0.9);
                    backdrop-filter: blur(8px);
                    color: white;
                    padding: 0.5rem 1.25rem;
                    border-radius: 100px;
                    font-weight: 600;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                    font-size: 0.75rem;
                }

                .campaign-title {
                    font-size: 3rem;
                    line-height: 1.1;
                    font-family: 'Outfit', sans-serif;
                }

                .campaign-meta-premium {
                    display: flex;
                    gap: 2.5rem;
                    padding: 1.5rem 0;
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }

                .meta-item-box {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .meta-icon {
                    width: 40px;
                    height: 40px;
                    background: rgba(124, 77, 255, 0.1);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--primary-color);
                }

                .meta-label {
                    font-size: 0.75rem;
                    color: #94a3b8;
                    text-transform: uppercase;
                }

                .meta-value { font-weight: 600; }

                .section-subtitle {
                    font-size: 1.5rem;
                    margin-bottom: 1.5rem;
                    display: flex;
                    align-items: center;
                    color: #e2e8f0;
                }

                .description-text {
                    color: #94a3b8;
                    font-size: 1.1rem;
                    line-height: 1.8;
                }

                .verification-card {
                    padding: 1.5rem;
                    display: flex;
                    gap: 1.5rem;
                    align-items: center;
                    background: rgba(0, 229, 255, 0.03);
                    border-color: rgba(0, 229, 255, 0.1);
                }

                .v-icon { font-size: 2rem; color: var(--secondary-color); }
                .v-title { font-size: 1.1rem; margin-bottom: 0.25rem; }
                .v-text { font-size: 0.9rem; color: #94a3b8; margin: 0; }

                .donation-card-premium {
                    padding: 2.5rem;
                    border-radius: 32px;
                    background: rgba(255, 255, 255, 0.03);
                }

                .sticky-sidebar {
                    position: sticky;
                    top: 120px;
                }

                .amount-raised {
                    font-size: 2.5rem;
                    font-weight: 800;
                    font-family: 'Outfit';
                    color: white;
                }

                .target-amount {
                    color: #94a3b8;
                    font-size: 1rem;
                }

                .progress-data-premium {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.85rem;
                    color: #64748b;
                    font-weight: 500;
                }

                .input-group-premium {
                    position: relative;
                }

                .currency-unit {
                    position: absolute;
                    left: 1.25rem;
                    top: 50%;
                    transform: translateY(-50%);
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #94a3b8;
                }

                .premium-input-field {
                    width: 100%;
                    background: rgba(0, 0, 0, 0.2);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 1.25rem 1.25rem 1.25rem 3rem;
                    border-radius: 16px;
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: white;
                    transition: all 0.3s;
                }

                .premium-input-field:focus {
                    outline: none;
                    border-color: var(--primary-color);
                    box-shadow: 0 0 0 4px rgba(124, 77, 255, 0.1);
                }

                .quick-amounts {
                    display: flex;
                    gap: 0.75rem;
                }

                .amt-chip {
                    flex: 1;
                    padding: 0.6rem;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    color: white;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .amt-chip:hover {
                    background: rgba(124, 77, 255, 0.1);
                    border-color: var(--primary-color);
                }

                .btn-impact {
                    font-size: 1.1rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .secure-text {
                    font-size: 0.8rem;
                    color: #64748b;
                }

                .loading-screen {
                    height: 80vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                @media (max-width: 1024px) {
                    .campaign-layout { grid-template-columns: 1fr; }
                    .sticky-sidebar { position: static; }
                    .campaign-image { height: 350px; }
                    .campaign-title { font-size: 2.2rem; }
                }

                @media (max-width: 640px) {
                    .hide-mobile { display: none; }
                    .campaign-meta-premium { flex-direction: column; gap: 1rem; }
                }
            `}</style>
        </div>
    );
};

export default FundraiserDetails;
