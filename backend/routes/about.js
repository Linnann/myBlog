const express = require('express');
const router = express.Router();
const About = require('../models/About');

// 获取关于信息
router.get('/', async (req, res) => {
    try {
        const about = await About.findOne();
        res.json(about);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 创建或更新关于信息
router.post('/', async (req, res) => {
    try {
        let about = await About.findOne();
        if (!about) {
            about = new About({
                title: req.body.title,
                description: req.body.description,
                sections: req.body.sections,
                skills: req.body.skills
            });
        } else {
            about.title = req.body.title || about.title;
            about.description = req.body.description || about.description;
            about.sections = req.body.sections || about.sections;
            about.skills = req.body.skills || about.skills;
        }

        const updatedAbout = await about.save();
        res.json(updatedAbout);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;