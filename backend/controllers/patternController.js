 
const Pattern = require('../models/pattern');
const mongoose = require('mongoose');
const createPattern = async (req, res, next) => {
    try {

        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({
                message: 'Invalid request body!'
            });
        }
        const { name, regex, description, testString, flags } = req.body;

        if (!name || !regex) {
            return res.status(400).json({
                message: 'Pattern name and regex are required!'
            });
        }
        if (
            typeof name !== 'string' ||
            typeof regex !== 'string'
        ) {
            return res.status(400).json({
                message: 'Pattern name and regex must be strings!'
            });
        }

        if (!name.trim() || !regex.trim()) {
            return res.status(400).json({
                message: 'Pattern name and regex cannot be empty!'
            });
        }

        if (
            (description !== undefined && typeof description !== 'string') ||
            (testString !== undefined && typeof testString !== 'string') ||
            (flags !== undefined && !Array.isArray(flags))
        ) {
            return res.status(400).json({
                message: 'Invalid description, test string, or flags format!'
            });
        }

        const validFlags = ['g', 'i', 'm', 's', 'u'];

        if (
            flags !== undefined &&
            (
                // Check if any flag is not a string or not in the valid flags list
                flags.some(flag => typeof flag !== 'string' || !validFlags.includes(flag)) ||
                // Check for duplicate flags
                new Set(flags).size !== flags.length
            )
        ) {
            return res.status(400).json({
                message: 'Invalid or duplicate regex flags!'
            });
        }
        // Validate regex syntax so that invalid regex patterns are not saved to the database
        try {
                new RegExp(regex, (flags || []).join(''));
            } catch (error) {
                return res.status(400).json({
                    message: 'Invalid regular expression syntax!'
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

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid pattern ID!'
            });
        }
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
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid pattern ID!'
            });
        }
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({
                message: 'Invalid request body!'
            });
        }
        const { name, regex, description, testString, flags } = req.body;
        if (!name || !regex) {
            return res.status(400).json({
                message: 'Pattern name and regex are required!'
            });
        }

        if (
            typeof name !== 'string' ||
            typeof regex !== 'string'
        ) {
            return res.status(400).json({
                message: 'Pattern name and regex must be strings!'
            });
        }

        if (!name.trim() || !regex.trim()) {
            return res.status(400).json({
                message: 'Pattern name and regex cannot be empty!'
            });
        }

        if (
            (description !== undefined && typeof description !== 'string') ||
            (testString !== undefined && typeof testString !== 'string') ||
            (flags !== undefined && !Array.isArray(flags))
        ) {
            return res.status(400).json({
                message: 'Invalid description, test string, or flags format!'
            });
        }

        const validFlags = ['g', 'i', 'm', 's', 'u'];

        if (
            flags !== undefined &&
            (
                flags.some(flag =>
                    typeof flag !== 'string' || !validFlags.includes(flag)
                ) ||
                new Set(flags).size !== flags.length
            )
        ) {
            return res.status(400).json({
                message: 'Invalid or duplicate regex flags!'
            });
        }
        try {
            new RegExp(regex, (flags || []).join(''));
        } catch (error) {
            return res.status(400).json({
                message: 'Invalid regular expression syntax!'
            });
        }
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
