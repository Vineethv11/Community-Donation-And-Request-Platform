import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { FaCheck, FaTimes, FaTrash, FaChartPie, FaExclamationTriangle, FaBoxOpen } from 'react-icons/fa';

const AdminDashboard = () => {
    const [fundraisers, setFundraisers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFundraisers = async () => {
            try {
                const res = await api.get('/fundraisers/admin/all');
                setFundraisers(res.data);
            } catch (err) {
                console.error(err);
                alert('Access Denied');
            } finally {
                setLoading(false);
            }
        };
        fetchFundraisers();
    }, []);

    const handleStatusChange = async (id, status) => {
        try {
            await api.put(`/fundraisers/admin/${id}/status`, { status });
            setFundraisers(fundraisers.map(f => f._id === id ? { ...f, status } : f));
        } catch (err) {
            console.error(err);
            alert('Update Failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to permanently delete this fundraiser? This action cannot be undone.')) return;
        try {
            await api.delete(`/fundraisers/admin/${id}`);
            setFundraisers(fundraisers.filter(f => f._id !== id));
        } catch (err) {
            console.error(err);
            alert('Deletion Failed');
        }
    };

    if (loading) return (
        <div className="admin-loading">
            <div className="loader"></div>
        </div>
    );

    const stats = {
        total: fundraisers.length,
        pending: fundraisers.filter(f => f.status === 'pending').length,
        active: fundraisers.filter(f => f.status === 'active').length
    };

    return (
        <div className="admin-dashboard-page animate-fade-in">
            <div className="hero-bg-glow small"></div>

            <div className="container-premium py-5">
                <div className="d-flex justify-content-between align-items-end mb-5">
                    <div>
                        <span className="hero-badge mb-2">Management Portal</span>
                        <h1 className="hero-title mb-0" style={{ fontSize: '2.5rem' }}>Admin Dashboard</h1>
                    </div>
                    <div className="admin-stats-summary glass-morphism">
                        <div className="stat-mini">
                            <span className="s-label">Total</span>
                            <span className="s-val">{stats.total}</span>
                        </div>
                        <div className="stat-mini">
                            <span className="s-label">Pending</span>
                            <span className="s-val text-warning">{stats.pending}</span>
                        </div>
                    </div>
                </div>

                {fundraisers.length === 0 ? (
                    <div className="empty-state-admin glass-morphism">
                        <FaBoxOpen className="empty-icon" />
                        <h3>No Fundraisers Found</h3>
                        <p>When users create campaigns, they will appear here for review.</p>
                    </div>
                ) : (
                    <div className="management-grid">
                        {fundraisers.map((f) => (
                            <div key={f._id} className="management-card glass-morphism animate-slide-up">
                                <div className="m-card-header">
                                    <div className="m-img" style={{ backgroundImage: `url(${f.image || 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400'})` }}>
                                        <div className={`m-status-badge ${f.status}`}>
                                            {f.status}
                                        </div>
                                    </div>
                                </div>
                                <div className="m-card-body">
                                    <h3 className="m-title">{f.title}</h3>
                                    <div className="m-meta">
                                        <span>By <strong>{f.createdBy?.name || 'Unknown'}</strong></span>
                                        <span>Goal: <strong>₹{f.targetAmount.toLocaleString()}</strong></span>
                                    </div>
                                    <div className="m-actions mt-4">
                                        {f.status !== 'active' && (
                                            <button
                                                className="btn-action approve"
                                                onClick={() => handleStatusChange(f._id, 'active')}
                                                title="Approve"
                                            >
                                                <FaCheck /> Approve
                                            </button>
                                        )}
                                        {f.status !== 'rejected' && (
                                            <button
                                                className="btn-action reject"
                                                onClick={() => handleStatusChange(f._id, 'rejected')}
                                                title="Reject"
                                            >
                                                <FaTimes /> Reject
                                            </button>
                                        )}
                                        <button
                                            className="btn-action delete"
                                            onClick={() => handleDelete(f._id)}
                                            title="Delete Permanently"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
                .admin-dashboard-page {
                    background: #0f172a;
                    min-height: 100vh;
                    padding-top: 80px;
                    color: white;
                    position: relative;
                }

                .admin-stats-summary {
                    display: flex;
                    gap: 2rem;
                    padding: 1rem 2rem;
                    border-radius: 16px;
                }

                .stat-mini {
                    display: flex;
                    flex-direction: column;
                }

                .s-label { font-size: 0.7rem; color: #94a3b8; text-transform: uppercase; }
                .s-val { font-size: 1.25rem; font-weight: 700; font-family: 'Outfit'; }

                .management-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
                    gap: 2rem;
                }

                .management-card {
                    overflow: hidden;
                    border-radius: 24px;
                    transition: transform 0.3s;
                }

                .management-card:hover {
                    transform: translateY(-5px);
                }

                .m-img {
                    height: 160px;
                    background-size: cover;
                    background-position: center;
                    position: relative;
                }

                .m-status-badge {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    padding: 0.25rem 0.75rem;
                    border-radius: 100px;
                    font-size: 0.7rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    backdrop-filter: blur(8px);
                }

                .m-status-badge.pending { background: rgba(245, 158, 11, 0.2); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3); }
                .m-status-badge.active { background: rgba(16, 185, 129, 0.2); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3); }
                .m-status-badge.rejected { background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); }

                .m-card-body { padding: 1.5rem; }
                .m-title { font-size: 1.1rem; margin-bottom: 0.75rem; font-family: 'Outfit'; }
                .m-meta { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.85rem; color: #94a3b8; }

                .m-actions {
                    display: flex;
                    gap: 0.75rem;
                }

                .btn-action {
                    padding: 0.5rem 1rem;
                    border-radius: 10px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.2s;
                    border: 1px solid transparent;
                }

                .btn-action.approve { background: rgba(16, 185, 129, 0.1); color: #10b981; }
                .btn-action.approve:hover { background: #10b981; color: white; }

                .btn-action.reject { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
                .btn-action.reject:hover { background: #f59e0b; color: white; }

                .btn-action.delete { 
                    background: rgba(239, 68, 68, 0.1); 
                    color: #ef4444; 
                    padding: 0.5rem; 
                    min-width: 38px; 
                    justify-content: center;
                    margin-left: auto;
                }
                .btn-action.delete:hover { background: #ef4444; color: white; }

                .empty-state-admin {
                    padding: 5rem;
                    text-align: center;
                    border-radius: 32px;
                }

                .empty-icon { font-size: 4rem; color: #334155; margin-bottom: 2rem; }

                .admin-loading { height: 80vh; display: flex; justify-content: center; align-items: center; }
            `}</style>
        </div>
    );
};

export default AdminDashboard;
