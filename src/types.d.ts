import express from 'express';

declare global {
    namespace Express {
        interface Request {
            userId?: string;  // Make it optional to avoid TypeScript errors when it's not present
        }
    }
}
