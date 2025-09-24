const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

// Only admin can access this route
router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
    res.json({ message: "welcome admin" });
});

// Both admin and manager can access this route
router.get("/manager", verifyToken, authorizeRoles("admin","manager"), (req, res) => {
    res.json({ message: "welcome manager" });
});

// All can access this route
router.get("/user", verifyToken, authorizeRoles("admin","manager","user"), (req, res) => {
    res.json({ message: "welcome user" });
});

module.exports = router;
 