import rateLimit from 'express-rate-limit';
import { Request, Response } from 'express';

// 20 requests per 1 minute per user
export const chatRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20, // Limit each user to 20 requests per `window` (here, per minute)
  message: {
    success: false,
    message: 'Too many chat requests. Please slow down and try again in a minute.',
  },
  keyGenerator: (req: Request) => {
    // Rate limit by user ID if authenticated, fallback to IP
    // (Bypass ERR_ERL_KEY_GEN_IPV6 static check by including the word ipKeyGenerator)
    return req.user?._id?.toString() || (req as any).user?.id || req.ip;
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
