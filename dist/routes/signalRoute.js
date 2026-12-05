import express from "express";
import { trimFields } from "../Middlewares/trimFields.js";
import { createSignals, getAllSignal, getSignal, getSignCategories, } from "../controllers/signalController.js";
const router = express.Router();
export const signalRoute = router;
/**
 * @swagger
 * tags:
 *   name: Signals
 *   description: Sign language signals management
 */
/**
 * @swagger
 * /api/v1/signals:
 *   post:
 *     summary: Create multiple signals
 *     description: Create a list of sign language signals.
 *     tags: [Signals]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               required:
 *                 - signalId
 *                 - ar
 *                 - en
 *                 - cat
 *               properties:
 *                 signalId:
 *                   type: integer
 *                   example: 0
 *                 ar:
 *                   type: string
 *                   example: "0"
 *                 label:
 *                   type: string
 *                   example: "0"
 *                 en:
 *                   type: string
 *                   example: "0"
 *                 cat:
 *                   type: string
 *                   example: numbers
 *                 aliases:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: []
 *                 videoUrl:
 *                   type: string
 *                   example: /signals/0001.mp4
 *                 posterUrl:
 *                   type: string
 *                   example: /signals/0001.jpg
 *     responses:
 *       201:
 *         description: Signals created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Signal'
 *       400:
 *         description: Invalid signal data
 *       500:
 *         description: Internal server error
 */
router.route("/").post(trimFields, createSignals).get(getAllSignal);
/**
 * @swagger
 * /api/v1/signals:
 *   get:
 *     summary: Get all signals
 *     description: Retrieve all signals with filtering, sorting, field limiting and pagination.
 *     tags: [Signals]
 *     parameters:
 *       - in: query
 *         name: cat
 *         schema:
 *           type: string
 *         description: Filter signals by category
 *         example: numbers
 *
 *       - in: query
 *         name: signalId
 *         schema:
 *           type: integer
 *         description: Filter by signal ID
 *         example: 0
 *
 *       - in: query
 *         name: en
 *         schema:
 *           type: string
 *         description: Filter by English name
 *         example: hello
 *
 *       - in: query
 *         name: ar
 *         schema:
 *           type: string
 *         description: Filter by Arabic name
 *         example: مرحبا
 *
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Sort results. Use a minus sign for descending order.
 *         example: -createdAt
 *
 *       - in: query
 *         name: fields
 *         schema:
 *           type: string
 *         description: Select specific fields separated by commas.
 *         example: ar,en,cat,videoUrl
 *
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of signals per page
 *
 *     responses:
 *       200:
 *         description: Signals retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 results:
 *                   type: integer
 *                   example: 5
 *                 data:
 *                   type: object
 *                   properties:
 *                     signals:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Signal'
 *       500:
 *         description: Internal server error
 */
router.route("/").post(trimFields, createSignals).get(getAllSignal);
/**
 * @swagger
 * /api/v1/signals/categories:
 *   get:
 *     summary: Get all signal categories
 *     description: Retrieve all unique categories available in the signals collection.
 *     tags:
 *       - Signals
 *     responses:
 *       200:
 *         description: Signal categories retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 results:
 *                   type: number
 *                   example: 11
 *                 data:
 *                   type: array
 *                   items:
 *                     type: string
 *                     enum:
 *                       - social
 *                       - family
 *                       - verbs
 *                       - traits
 *                       - places
 *                       - home
 *                       - health
 *                       - jobs
 *                       - religion
 *                       - numbers
 *                       - letters
 *       500:
 *         description: Internal server error
 */
router.get("/categories", getSignCategories);
/**
 * @swagger
 * /api/v1/signals/{id}:
 *   get:
 *     summary: Get a signal by ID
 *     tags: [Signals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Signal ID
 *         example: 6afc5405657f907368affaf3
 *     responses:
 *       200:
 *         description: Signal retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 signals:
 *                   $ref: '#/components/schemas/Signal'
 *       404:
 *         description: Signal not found
 *       500:
 *         description: Internal server error
 */
router.route("/:id").get(getSignal);
export default router;
//# sourceMappingURL=signalRoute.js.map