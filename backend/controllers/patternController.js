 
const Pattern = require('../models/pattern');

const createPattern = async (req, res, next) => {
    try {
        const { name, regex, description, testString, flags } = req.body;

        if (!name || !regex) {
            return res.status(400).json({
                message: 'Pattern name and regex are required!'
            });
        }

        const newPattern = await Pattern.create({
            user: req.user.userId,
            name,
            regex,
            description,
            testString,
            flags: flags || []
        });

        return res.status(201).json({
            message: 'Pattern saved successfully!',
            pattern: newPattern
        });

    } catch (error) {
        next(error); // Pass the error to the error handling middleware
    }
};



const getPatterns = async (req, res, next) => {
    try {
        const patterns = await Pattern.find({
            user: req.user.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            count: patterns.length,
            patterns
        });

    } catch (error) {
        next(error); // Pass the error to the error handling middleware
    }
};

const deletePattern = async (req, res, next) => {
    try {
        const pattern = await Pattern.findOneAndDelete({
            _id: req.params.id,
            user: req.user.userId
        });

        if (!pattern) {
            return res.status(404).json({
                message: 'Pattern not found!'
            });
        }

        return res.status(200).json({
            message: 'Pattern deleted successfully!'
        });

    } catch (error) {
        next(error); // Pass the error to the error handling middleware
    }
};

const updatePattern = async (req, res, next) => {
    try {
        const { name, regex, description, testString, flags } = req.body;

        const pattern = await Pattern.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.userId
            },
            {
                name,
                regex,
                description,
                testString,
                flags: flags || []
            },
            {
                new: true,  // Return the updated document
                runValidators: true  // Ensure the update adheres to the schema
            }
        );

        if (!pattern) {
            return res.status(404).json({
                message: 'Pattern not found!'
            });
        }

        return res.status(200).json({
            message: 'Pattern updated successfully!',
            pattern
        });

    } catch (error) {
        next(error); // Pass the error to the error handling middleware
        
    }
};
module.exports = { createPattern, getPatterns, deletePattern, updatePattern };
