import express, { Request, Response, NextFunction } from 'express';
import userRouter from './user/user.routes.js';
import settingsRouter from './settings/settings.routes.js';
import profileRouter from './profile/profile.routes.js';
import activityRouter from './activity/activity.routes.js';
import favoriteRouter from './favorite/favorite.routes.js';
import leaderboardRouter from './leaderboard/leaderboard.routes.js';
import eventRouter from './event/event.routes.js';
import analyticsRouter from './analytics/analytics.routes.js';
import locationRouter from './location/location.routes.js';
import advancedRouter from './advanced/advanced.routes.js';
import { setupBloomFilter } from './advanced/advanced.service.js';

const app = express();

app.use(express.json());

app.use('/api/users', userRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/profiles', profileRouter);
app.use('/api/activities', activityRouter);
app.use('/api/favorites', favoriteRouter);
app.use('/api/leaderboards', leaderboardRouter);
app.use('/api/events', eventRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/locations', locationRouter);
app.use('/api/advanced', advancedRouter);

// Initialize Bloom Filter on startup
setupBloomFilter();

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({
        message: 'Internal Server Error',
        error: err.message,
    });
});

export default app;