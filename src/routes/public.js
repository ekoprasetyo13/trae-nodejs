import express from 'express';
import { getDb } from '../db.js';
import { successResponse, errorResponse } from '../utils/response.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Public
 *   description: Publicly available sample APIs
 */

/**
 * @swagger
 * /api/public/all:
 *   get:
 *     summary: Get all samples
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: List of all samples
 */
router.get('/all', async (req, res) => {
  const db = await getDb();
  const samples = await db.all('SELECT * FROM samples');
  return successResponse(res, 'All samples retrieved', samples);
});

/**
 * @swagger
 * /api/public/fruits:
 *   get:
 *     summary: Get only fruits
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: List of fruits
 */
router.get('/fruits', async (req, res) => {
  const db = await getDb();
  const samples = await db.all('SELECT * FROM samples WHERE type = ?', 'Fruit');
  return successResponse(res, 'Fruits retrieved', samples);
});

/**
 * @swagger
 * /api/public/vegetables:
 *   get:
 *     summary: Get only vegetables
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: List of vegetables
 */
router.get('/vegetables', async (req, res) => {
  const db = await getDb();
  const samples = await db.all('SELECT * FROM samples WHERE type = ?', 'Vegetable');
  return successResponse(res, 'Vegetables retrieved', samples);
});

/**
 * @swagger
 * /api/public/snacks:
 *   get:
 *     summary: Get only snacks
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: List of snacks
 */
router.get('/snacks', async (req, res) => {
  const db = await getDb();
  const samples = await db.all('SELECT * FROM samples WHERE type = ?', 'Snack');
  return successResponse(res, 'Snacks retrieved', samples);
});

/**
 * @swagger
 * /api/public/drinks:
 *   get:
 *     summary: Get only drinks
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: List of drinks
 */
router.get('/drinks', async (req, res) => {
  const db = await getDb();
  const samples = await db.all('SELECT * FROM samples WHERE type = ?', 'Drink');
  return successResponse(res, 'Drinks retrieved', samples);
});

/**
 * @swagger
 * /api/public/desserts:
 *   get:
 *     summary: Get only desserts
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: List of desserts
 */
router.get('/desserts', async (req, res) => {
  const db = await getDb();
  const samples = await db.all('SELECT * FROM samples WHERE type = ?', 'Dessert');
  return successResponse(res, 'Desserts retrieved', samples);
});

/**
 * @swagger
 * /api/public/search:
 *   get:
 *     summary: Search samples by name
 *     tags: [Public]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Search query
 *     responses:
 *       200:
 *         description: Search results
 */
router.get('/search', async (req, res) => {
  const { q } = req.query;
  const db = await getDb();
  const samples = await db.all('SELECT * FROM samples WHERE name LIKE ?', `%${q || ''}%`);
  return successResponse(res, `Search results for "${q || ''}"`, samples);
});

/**
 * @swagger
 * /api/public/random:
 *   get:
 *     summary: Get a random sample
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: Random sample retrieved
 */
router.get('/random', async (req, res) => {
  const db = await getDb();
  const sample = await db.get('SELECT * FROM samples ORDER BY RANDOM() LIMIT 1');
  return successResponse(res, 'Random sample retrieved', sample);
});

/**
 * @swagger
 * /api/public/count:
 *   get:
 *     summary: Get total count of samples
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: Count retrieved
 */
router.get('/count', async (req, res) => {
  const db = await getDb();
  const count = await db.get('SELECT COUNT(*) as count FROM samples');
  return successResponse(res, 'Total count retrieved', count);
});

/**
 * @swagger
 * /api/public/types:
 *   get:
 *     summary: Get all sample types
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: Types retrieved
 */
router.get('/types', async (req, res) => {
  const db = await getDb();
  const types = await db.all('SELECT DISTINCT type FROM samples');
  return successResponse(res, 'Sample types retrieved', types.map(t => t.type));
});

export default router;
