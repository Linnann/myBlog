const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// 获取联系信息
router.get('/', async (req, res) => {
    try {
        const contact = await Contact.findOne();
        res.json(contact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 创建或更新联系信息
router.post('/', async (req, res) => {
    try {
        let contact = await Contact.findOne();
        if (!contact) {
            contact = new Contact({
                title: req.body.title,
                description: req.body.description,
                email: req.body.email,
                github: req.body.github,
                linkedin: req.body.linkedin
            });
        } else {
            contact.title = req.body.title || contact.title;
            contact.description = req.body.description || contact.description;
            contact.email = req.body.email || contact.email;
            contact.github = req.body.github || contact.github;
            contact.linkedin = req.body.linkedin || contact.linkedin;
        }

        const updatedContact = await contact.save();
        res.json(updatedContact);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;