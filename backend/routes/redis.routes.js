import { test } from "../controller/redis.controller.js";
import express from 'express'
import { protect } from "../middleware/auth.middleware.js";
import { rateLimitter } from "../middleware/rateLimiter.middleware.js";
import { abuseDetect } from "../middleware/abuseDetector.middleware.js";
const router = express.Router()

router.get('/test' ,protect ,rateLimitter , abuseDetect , test)

export default router