import express from 'express';
import {
    userLogin,
    userRegister,
    isLoggedin,
    userLogout
} from '../controller/auth.controller.js';

const router = express.Router();

router.post('/login', userLogin);
router.post('/register', userRegister);
router.get('/isLoggedin', isLoggedin);
router.get('/logout', userLogout);

export default router;