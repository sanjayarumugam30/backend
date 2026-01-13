const router = require('express').Router();
const Role = require('../models/Role');

// GET all roles
router.get('/', async (req, res) => {
    try {
        const roles = await Role.find();
        res.json(roles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new role
router.post('/', async (req, res) => {
    const role = new Role(req.body);
    try {
        const newRole = await role.save();
        res.status(201).json(newRole);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE role
router.delete('/:id', async (req, res) => {
    try {
        await Role.findByIdAndDelete(req.params.id);
        res.json({ message: 'Role deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ADD TOPIC to Role
router.post('/:id/topics', async (req, res) => {
    try {
        const role = await Role.findById(req.params.id);
        if (!role) return res.status(404).send('Role not found');
        role.topics.push(req.body);
        await role.save();
        res.json(role);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// UPDATE role
router.put('/:id', async (req, res) => {
    try {
        const updatedRole = await Role.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedRole);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
