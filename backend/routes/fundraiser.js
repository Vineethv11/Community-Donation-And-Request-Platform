const express = require('express');
const router = express.Router();
const Fundraiser = require('../models/Fundraiser');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// Get all active fundraisers
router.get('/', async (req, res) => {
    try {
        // Only show active fundraisers to public
        const fundraisers = await Fundraiser.find({ status: 'active' }).populate('createdBy', 'name');
        res.json(fundraisers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get all fundraisers (Admin only)
router.get('/admin/all', [auth, admin], async (req, res) => {
    try {
        const fundraisers = await Fundraiser.find().populate('createdBy', 'name');
        res.json(fundraisers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Approve/Reject Fundraiser (Admin)
router.put('/admin/:id/status', [auth, admin], async (req, res) => {
    const { status } = req.body; // 'active' or 'rejected'
    try {
        let fundraiser = await Fundraiser.findById(req.params.id);
        if (!fundraiser) return res.status(404).json({ msg: 'Fundraiser not found' });

        fundraiser.status = status;
        await fundraiser.save();
        res.json(fundraiser);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get single fundraiser
router.get('/:id', async (req, res) => {
    try {
        const fundraiser = await Fundraiser.findById(req.params.id).populate('createdBy', 'name');
        if (!fundraiser) return res.status(404).json({ msg: 'Fundraiser not found' });
        res.json(fundraiser);
    } catch (err) {
        if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Fundraiser not found' });
        res.status(500).send('Server Error');
    }
});

// Create fundraiser (Protected)
router.post('/', auth, async (req, res) => {
    const { title, description, targetAmount, category, image } = req.body;
    try {
        const newFundraiser = new Fundraiser({
            title,
            description,
            targetAmount,
            category,
            image,
            createdBy: req.user.id,
        });
        const fundraiser = await newFundraiser.save();
        res.json(fundraiser);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Delete Fundraiser (Admin Only)
router.delete('/admin/:id', [auth, admin], async (req, res) => {
    try {
        const fundraiser = await Fundraiser.findById(req.params.id);
        if (!fundraiser) return res.status(404).json({ msg: 'Fundraiser not found' });

        await fundraiser.deleteOne();
        res.json({ msg: 'Fundraiser removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
