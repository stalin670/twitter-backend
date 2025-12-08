import express from 'express';
import {
    createTweet,
    deleteTweet,
    likeOrDislikeTweet,
    getAllTweets,
    getUserTweets,
    getExploreTweets
} from '../controller/tweet.controller.js';
import { verifyToken } from '../verifyToken.js';

const router = express.Router();

router.post('/', verifyToken, createTweet);
router.delete('/:id', verifyToken, deleteTweet);
router.post('/:id/like', verifyToken, likeOrDislikeTweet);
router.get('/timeline', getAllTweets);
router.get('/explore', getExploreTweets);
router.get('/user/all/:id', getUserTweets);

export default router;