import express from 'express';
import {
    getUser,
    updateUser,
    deleteUser,
    followUser,
    unfollowUser
} from '../controller/user.controller.js';
import { verifyToken } from "../verifyToken.js";

const router = express.Router();

router.get('/:id', getUser);
router.put('/:id', verifyToken, updateUser);
router.delete('/:id', verifyToken, deleteUser);
router.put('/follow/:id', verifyToken, followUser);
router.put('/unfollow/:id', verifyToken, unfollowUser);

export default router;