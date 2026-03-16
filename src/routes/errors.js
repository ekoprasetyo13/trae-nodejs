import express from 'express';
import { errorResponse } from '../utils/response.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Errors
 *   description: Endpoints to test different error responses
 */

/**
 * @swagger
 * /api/errors/400:
 *   get:
 *     summary: Bad Request error
 *     tags: [Errors]
 */
router.get('/400', (req, res) => {
  return errorResponse(res, 'Bad Request', 400);
});

/**
 * @swagger
 * /api/errors/401:
 *   get:
 *     summary: Unauthorized error
 *     tags: [Errors]
 */
router.get('/401', (req, res) => {
  return errorResponse(res, 'Unauthorized', 401);
});

/**
 * @swagger
 * /api/errors/403:
 *   get:
 *     summary: Forbidden error
 *     tags: [Errors]
 */
router.get('/403', (req, res) => {
  return errorResponse(res, 'Forbidden', 403);
});

/**
 * @swagger
 * /api/errors/404:
 *   get:
 *     summary: Not Found error
 *     tags: [Errors]
 */
router.get('/404', (req, res) => {
  return errorResponse(res, 'Not Found', 404);
});

/**
 * @swagger
 * /api/errors/405:
 *   get:
 *     summary: Method Not Allowed error
 *     tags: [Errors]
 */
router.get('/405', (req, res) => {
  return errorResponse(res, 'Method Not Allowed', 405);
});

/**
 * @swagger
 * /api/errors/408:
 *   get:
 *     summary: Request Timeout error
 *     tags: [Errors]
 */
router.get('/408', (req, res) => {
  return errorResponse(res, 'Request Timeout', 408);
});

/**
 * @swagger
 * /api/errors/500:
 *   get:
 *     summary: Internal Server Error
 *     tags: [Errors]
 */
router.get('/500', (req, res) => {
  return errorResponse(res, 'Internal Server Error', 500);
});

/**
 * @swagger
 * /api/errors/503:
 *   get:
 *     summary: Service Unavailable error
 *     tags: [Errors]
 */
router.get('/503', (req, res) => {
  return errorResponse(res, 'Service Unavailable', 503);
});

/**
 * @swagger
 * /api/errors/504:
 *   get:
 *     summary: Gateway Timeout error
 *     tags: [Errors]
 */
router.get('/504', (req, res) => {
  return errorResponse(res, 'Gateway Timeout', 504);
});

export default router;
