const express = require('express');
const router = express.Router();
const db = require('../database');

// Mock Social Login
// POST /api/v1/auth/oauth
router.post('/oauth', (req, res) => {
    const { provider, access_token, nickname, profile_image_url } = req.body;

    if (!provider || !access_token) {
        return res.status(400).json({ success: false, message: 'Missing provider or access_token' });
    }

    // In a real app, we would verify the access_token with the provider (Kakao/Naver/Google)
    // Here we just mock it.

    // Check if user exists (by mock logic, usually we'd use the provider's user ID)
    // For simplicity, we'll assume the access_token IS the unique ID for this mock.
    const provider_id = access_token;

    const sql = `SELECT * FROM users WHERE provider = ? AND provider_id = ?`;
    db.get(sql, [provider, provider_id], (err, row) => {
        if (err) {
            return res.status(500).json({ success: false, message: err.message });
        }

        if (row) {
            // User exists, return user info
            res.json({
                success: true,
                data: {
                    user_id: row.id,
                    email: row.email,
                    nickname: row.nickname,
                    profile_image_url: row.profile_image_url,
                    access_token: 'mock_jwt_token_' + row.id // In real app, issue our own JWT
                }
            });
        } else {
            // User doesn't exist, create new user
            const insertSql = `INSERT INTO users (provider, provider_id, nickname, profile_image_url) VALUES (?, ?, ?, ?)`;
            db.run(insertSql, [provider, provider_id, nickname || 'Golfer', profile_image_url], function (err) {
                if (err) {
                    return res.status(500).json({ success: false, message: err.message });
                }
                res.json({
                    success: true,
                    data: {
                        user_id: this.lastID,
                        email: null,
                        nickname: nickname || 'Golfer',
                        profile_image_url: profile_image_url,
                        access_token: 'mock_jwt_token_' + this.lastID
                    }
                });
            });
        }
    });
});

module.exports = router;
