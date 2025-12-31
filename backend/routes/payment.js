const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Razorpay = require('razorpay');

// Helper to check for Razorpay keys (optional)
const getRazorpayInstance = () => {
    if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
        return new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });
    }
    return null;
};

// 1. Create Razorpay Order (Optional)
router.post('/razorpay-order', auth, async (req, res) => {
    const { amount } = req.body;
    const razorpay = getRazorpayInstance();

    if (!razorpay) {
        return res.status(400).json({ msg: 'Razorpay keys not configured' });
    }

    try {
        const options = {
            amount: amount * 100, // amount in paise
            currency: "INR",
            receipt: "receipt_" + Date.now(),
        };
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (err) {
        console.error("Razorpay Error:", err);
        res.status(500).send('Server Error');
    }
});

// 2. Manual Payment / Verification
router.post('/manual-payment', auth, async (req, res) => {
    const { amount, transactionId, method } = req.body;
    console.log(`Manual Payment: Amount=${amount}, TxnID=${transactionId}, Method=${method}`);

    // Here you would typically verify the TxnID with a webhook or manual admin check.
    // For now, we auto-accept it.

    res.json({
        success: true,
        message: 'Payment Recorded',
        transactionId: transactionId || 'MANUAL_' + Date.now()
    });
});

module.exports = router;
