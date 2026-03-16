import express from 'express';
import { getDb } from '../db.js';
import { authMiddleware } from '../middleware/auth.js';
import { successResponse, errorResponse } from '../utils/response.js';

const router = express.Router();

router.use(authMiddleware);

/**
 * @swagger
 * tags:
 *   name: Protected
 *   description: APIs that require authentication
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * /api/protected/secrets:
 *   get:
 *     summary: Get all secret samples
 *     tags: [Protected]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of secrets
 */
router.get('/secrets', async (req, res) => {
  const db = await getDb();
  const secrets = await db.all('SELECT * FROM secret_samples');
  return successResponse(res, 'Secrets retrieved', secrets);
});

/**
 * @swagger
 * /api/protected/profile:
 *   get:
 *     summary: Get current user profile
 *     tags: [Protected]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user info
 */
router.get('/profile', async (req, res) => {
  return successResponse(res, 'User profile retrieved', req.user);
});

/**
 * @swagger
 * /api/protected/my-secrets:
 *   get:
 *     summary: Get secrets owned by current user
 *     tags: [Protected]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User secrets retrieved
 */
router.get('/my-secrets', async (req, res) => {
  const db = await getDb();
  const secrets = await db.all('SELECT * FROM secret_samples WHERE owner_id = ?', req.user.id);
  return successResponse(res, 'My secrets retrieved', secrets);
});

/**
 * @swagger
 * /api/protected/secret/{id}:
 *   get:
 *     summary: Get a specific secret by ID
 *     tags: [Protected]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Secret retrieved
 *       404:
 *         description: Secret not found
 */
router.get('/secret/:id', async (req, res) => {
  const { id } = req.params;
  const db = await getDb();
  const secret = await db.get('SELECT * FROM secret_samples WHERE id = ?', id);
  if (!secret) return errorResponse(res, 'Secret not found', 404);
  return successResponse(res, 'Secret retrieved', secret);
});

/**
 * @swagger
 * /api/protected/stats:
 *   get:
 *     summary: Get secret statistics
 *     tags: [Protected]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Stats retrieved
 */
router.get('/stats', async (req, res) => {
  const db = await getDb();
  const total = await db.get('SELECT COUNT(*) as count FROM secret_samples');
  const myTotal = await db.get('SELECT COUNT(*) as count FROM secret_samples WHERE owner_id = ?', req.user.id);
  return successResponse(res, 'Secret statistics retrieved', { total: total.count, my_total: myTotal.count });
});

export default router;
