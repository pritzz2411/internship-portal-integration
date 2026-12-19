
'use strict';

const express = require('express');

function healthRouter(db, { version = process.env.APP_VERSION || 'dev' } = {}) {
    const router = express.Router();

    // Checks whether the server is running
    router.get('/health', (req, res) => {
        res.status(200).json({
            status: 'ok',
            data: {
                uptime_s: Math.floor(process.uptime()),
                version
            }
        });
    });

    // Checks whether the database is responding
    router.get('/ready', (req, res) => {
        try {
            db.prepare('SELECT 1').get();

            res.status(200).json({
                status: 'ok',
                data: { db: 'ok' }
            });
        } catch (error) {
            res.status(503).json({
                status: 'error',
                error: {
                    code: 'NOT_READY',
                    message: 'Database is unavailable'
                }
            });
        }
    });

    return router;
}

module.exports = { healthRouter };
