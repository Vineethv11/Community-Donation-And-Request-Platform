import React, { useState } from 'react';
import api from '../utils/api';

const generateQRUrl = (amount) => {
    const upiId = "kindraise@upi";
    const name = "KindRaise";
    const upiString = `upi://pay?pa=${upiId}&pn=${name}&am=${amount}&cu=INR`;
    return `https://chart.googleapis.com/chart?chs=200x200&cht=qr&chl=${encodeURIComponent(upiString)}`;
};

const PaymentModal = ({ amount, fundraiserId, onClose }) => {
    const [transactionId, setTransactionId] = useState('');
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [donationData, setDonationData] = useState(null);

    const handleManualPayment = async (e) => {
        e.preventDefault();
        if (!transactionId) {
            setError('Please enter the Transaction ID/UTI from your payment app.');
            return;
        }

        setProcessing(true);
        setError('');

        try {
            const paymentRes = await api.post('/payment/manual-payment', {
                amount,
                transactionId,
                method: 'upi_qr'
            });

            if (paymentRes.data.success) {
                const donateRes = await api.post('/donations', {
                    fundraiserId,
                    amount,
                    transactionId
                });

                setDonationData(donateRes.data);
                setSuccess(true);
            }
        } catch (err) {
            console.error(err);
            setError('Failed to verify payment. Please try again.');
        } finally {
            setProcessing(false);
        }
    };

    if (success) {
        return (
            <div style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
            }}>
                <div className="bg-white p-5 rounded-4 shadow-lg animate-fade-in" style={{ width: '450px', textAlign: 'center' }}>
                    <div className="mb-4">
                        <div style={{
                            width: '80px', height: '80px', backgroundColor: '#ecfdf5', color: '#10b981',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto', fontSize: '40px'
                        }}>
                            ✓
                        </div>
                    </div>
                    <h3 className="mb-2" style={{ fontWeight: '700', color: '#1e293b' }}>Payment Successful!</h3>
                    <p className="text-secondary mb-4">Thank you for your generous contribution. A receipt has been sent to your email.</p>

                    <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px dashed #cbd5e1', marginBottom: '24px' }}>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-secondary">Amount Paid</span>
                            <span className="fw-bold text-dark">₹{amount}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-secondary">Transaction ID</span>
                            <span className="text-darkSmall" style={{ fontFamily: 'monospace' }}>{transactionId}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                            <span className="text-secondary">Status</span>
                            <span className="badge bg-success">Confirmed</span>
                        </div>
                    </div>

                    <button
                        className="btn btn-primary w-100 py-3"
                        onClick={() => onClose(true)}
                        style={{ borderRadius: '12px', fontWeight: '600' }}
                    >
                        Done
                    </button>
                    <p className="mt-3 small text-muted">KindRaise - Collective Kindness</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(3px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
            <div className="bg-white p-4 rounded-4 shadow-lg" style={{ width: '400px', textAlign: 'center' }}>
                <h4 className="v-title mb-4" style={{ fontWeight: '700' }}>Secure UPI Payment</h4>
                <div style={{ backgroundColor: '#f1f5f9', padding: '15px', borderRadius: '12px', marginBottom: '20px' }}>
                    <p className="mb-1 text-secondary">Pay Amount</p>
                    <h2 className="mb-0" style={{ color: '#7c4dff', fontWeight: '800' }}>₹{amount}</h2>
                </div>

                <div className="mb-4 p-3 border rounded-4 d-inline-block bg-white shadow-sm">
                    <img src={generateQRUrl(amount)} alt="UPI QR Code" width="200" height="200" />
                </div>

                <p className="small text-muted mb-4">
                    Scan with any UPI app (GPay, PhonePe, Paytm).<br />
                    Then enter the <b>12-digit Transaction ID</b>.
                </p>

                <form onSubmit={handleManualPayment}>
                    <div className="mb-4 text-start">
                        <label className="form-label">Transaction ID / UTI</label>
                        <input
                            type="text"
                            className="form-control py-3"
                            placeholder="e.g. 123456789012"
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            required
                            style={{ borderRadius: '10px' }}
                        />
                    </div>

                    {error && <div className="text-danger small mb-3 alert alert-danger py-2">{error}</div>}

                    <div className="d-grid gap-2">
                        <button type="submit" className="btn btn-primary py-3" disabled={processing} style={{ borderRadius: '10px', fontWeight: '600' }}>
                            {processing ? (
                                <><span className="spinner-border spinner-border-sm me-2"></span> Verifying...</>
                            ) : 'Verify & Donate'}
                        </button>
                        <button type="button" className="btn btn-outline py-3" onClick={() => onClose(false)} disabled={processing} style={{ borderRadius: '10px' }}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PaymentModal;
