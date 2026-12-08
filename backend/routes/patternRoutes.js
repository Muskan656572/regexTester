const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const { createPattern, getPatterns, deletePattern, updatePattern } = require('../controllers/patternController');

// Save Pattern
router.post('/', authMiddleware, createPattern);

// Get All Saved Patterns
router.get('/', authMiddleware, getPatterns);

// Delete a Pattern
router.delete('/:id', authMiddleware, deletePattern);

// Update a Pattern
router.put('/:id', authMiddleware, updatePattern);

module.exports = router;
