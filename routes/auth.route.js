import express from 'express';
import {
    userLogin,
    userRegister,
    isLoggedin,
    userLogout
} from '../controller/auth.controller.js';

import { verifyToken } from '../verifyToken.js';

const router = express.Router();

router.post('/login', userLogin);
router.post('/register', userRegister);
router.get('/isLoggedin', verifyToken, isLoggedin);
router.post('/logout', userLogout);

export default router;