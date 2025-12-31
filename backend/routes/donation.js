const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');
const Fundraiser = require('../models/Fundraiser');
const auth = require('../middleware/auth');
const User = require('../models/User'); // Import User model
const { sendDonationReceipt } = require('../utils/emailService');

// Donate (Protected)
router.post('/', auth, async (req, res) => {
    const { fundraiserId, amount, transactionId } = req.body;
    try {
        const fundraiser = await Fundraiser.findById(fundraiserId);
        if (!fundraiser) return res.status(404).json({ msg: 'Fundraiser not found' });

        const donation = new Donation({
            donor: req.user.id,
            fundraiser: fundraiserId,
            amount,
            transactionId
        });

        await donation.save();

        // Update collected amount
        fundraiser.collectedAmount += amount;
        await fundraiser.save();

        // Send Email Receipt
        try {
            const user = await User.findById(req.user.id);
            if (user) {
                await sendDonationReceipt(user, donation, fundraiser);
            }
        } catch (emailErr) {
            console.error('Donation receipt email failed:', emailErr.message);
        }

        res.json(donation);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get user donations
router.get('/my-donations', auth, async (req, res) => {
    try {
        const donations = await Donation.find({ donor: req.user.id }).populate('fundraiser', 'title');
        res.json(donations);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
