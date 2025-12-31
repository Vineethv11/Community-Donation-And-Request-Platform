import React, { useState } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { FaRocket, FaImage, FaBullseye, FaTag, FaAlignLeft } from 'react-icons/fa';

const CreateFundraiser = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        targetAmount: '',
        category: 'Education',
        image: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/fundraisers', formData);
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.msg || 'Error Creating Fundraiser');
        }
    };

    return (
        <div className="create-fundraiser-page">
            <div className="hero-bg-glow small"></div>

            <div className="container-premium py-5 animate-fade-in">
                <div className="create-fundraiser-wrapper">
                    <div className="form-header text-center mb-5">
                        <div className="hero-badge mx-auto">
                            <span className="badge-dot"></span>
                            Share Your Vision
                        </div>
                        <h1 className="hero-title mt-3">Start Your <span className="text-gradient">Impact Journey</span></h1>
                        <p className="hero-description mx-auto">Fill in the details below to launch your fundraising campaign and reach donors worldwide.</p>
                    </div>

                    <div className="glass-morphism premium-form-card p-4 p-md-5">
                        <form onSubmit={handleSubmit} className="modern-form">
                            <div className="row g-4">
                                <div className="col-12 mb-2">
                                    <div className="input-group-premium">
                                        <label className="premium-label"><FaTag className="me-2" /> Campaign Title</label>
                                        <input
                                            type="text"
                                            name="title"
                                            className="premium-input"
                                            placeholder="What's your project about?"
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6 mb-2">
                                    <div className="input-group-premium">
                                        <label className="premium-label"><FaRocket className="me-2" /> Category</label>
                                        <select name="category" className="premium-select" onChange={handleChange}>
                                            <option value="Education">Education</option>
                                            <option value="Health">Health</option>
                                            <option value="Disaster Relief">Disaster Relief</option>
                                            <option value="Emergency Aid">Emergency Aid</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-md-6 mb-2">
                                    <div className="input-group-premium">
                                        <label className="premium-label"><FaBullseye className="me-2" /> Target Goal (₹)</label>
                                        <input
                                            type="number"
                                            name="targetAmount"
                                            className="premium-input"
                                            placeholder="e.g. 50000"
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="col-12 mb-2">
                                    <div className="input-group-premium">
                                        <label className="premium-label"><FaImage className="me-2" /> Cover Image URL</label>
                                        <input
                                            type="text"
                                            name="image"
                                            className="premium-input"
                                            placeholder="https://images.unsplash.com/..."
                                            onChange={handleChange}
                                        />
                                        <p className="input-hint">Use a high-quality landscape image for better engagement.</p>
                                    </div>
                                </div>

                                <div className="col-12 mb-4">
                                    <div className="input-group-premium">
                                        <label className="premium-label"><FaAlignLeft className="me-2" /> The Story</label>
                                        <textarea
                                            name="description"
                                            className="premium-textarea"
                                            rows="5"
                                            placeholder="Describe why this cause needs support..."
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="col-12 text-center">
                                    <button type="submit" className="btn btn-primary btn-lg px-5 py-3">
                                        Launch My Campaign
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <style>{`
                .create-fundraiser-page {
                    background: #0f172a;
                    min-height: 100vh;
                    position: relative;
                    padding-top: 100px;
                }

                .hero-bg-glow.small {
                    width: 40%;
                    height: 50%;
                    top: 0;
                    opacity: 0.6;
                }

                .create-fundraiser-wrapper {
                    max-width: 900px;
                    margin: 0 auto;
                }

                .premium-form-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                }

                .input-group-premium {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }

                .premium-label {
                    color: #94a3b8;
                    font-size: 0.9rem;
                    font-weight: 500;
                    display: flex;
                    align-items: center;
                }

                .premium-input, .premium-select, .premium-textarea {
                    background: rgba(15, 23, 42, 0.5);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 12px;
                    padding: 1rem;
                    color: white;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }

                .premium-input:focus, .premium-select:focus, .premium-textarea:focus {
                    outline: none;
                    border-color: var(--primary-color);
                    background: rgba(15, 23, 42, 0.8);
                    box-shadow: 0 0 0 4px rgba(124, 77, 255, 0.1);
                }

                .premium-select option {
                    background: #1e293b;
                    color: white;
                }

                .input-hint {
                    color: #64748b;
                    font-size: 0.8rem;
                    margin-top: 0.25rem;
                }

                .hero-title {
                    font-size: 3.5rem;
                    line-height: 1.2;
                }

                @media (max-width: 768px) {
                    .hero-title { font-size: 2.5rem; }
                    .premium-form-card { padding: 2rem !important; }
                }
            `}</style>
        </div>
    );
};

export default CreateFundraiser;
