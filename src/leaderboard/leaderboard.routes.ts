import express from 'express';
import catchAsync from '../shared/utils/catchAsync.js';
import * as leaderboardController from './leaderboard.controller.js';
import { validateRequest } from '../shared/middleware/validateRequest.js';
import { updateScoreSchema, boardParamSchema, boardUserParamSchema } from './leaderboard.dto.js';

const router = express.Router({ mergeParams: true });

router.post('/:boardId/players/:userId', validateRequest(updateScoreSchema), catchAsync(leaderboardController.updateScore));
router.get('/:boardId/top', validateRequest(boardParamSchema), catchAsync(leaderboardController.getTopPlayers));
router.get('/:boardId/players/:userId/rank', validateRequest(boardUserParamSchema), catchAsync(leaderboardController.getPlayerRank));

export default router;