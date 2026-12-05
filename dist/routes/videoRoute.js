import express from "express";
import { uploadVideoController } from "../controllers/videoController.js";
import { uploadVideo } from "../Middlewares/uploadVideo.js";
const router = express.Router();
export const videoRoute = router;
/**
 * @swagger
 * /api/v1/videos/upload:
 *   post:
 *     summary: Upload a video
 *     description: Upload a video file to the server.
 *     tags: [Videos]
 *
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - video
 *             properties:
 *               video:
 *                 type: string
 *                 format: binary
 *                 description: Video file to upload
 *
 *     responses:
 *       200:
 *         description: Video uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Video uploaded successfully
 *                 video:
 *                   type: object
 *                   properties:
 *                     filename:
 *                       type: string
 *                       example: a4de7d93-f3d9-4298-b669-5bbd9c31fbb2.mp4
 *                     originalName:
 *                       type: string
 *                       example: 0001.mp4
 *                     url:
 *                       type: string
 *                       example: /uploads/videos/a4de7d93-f3d9-4298-b669-5bbd9c31fbb2.mp4
 *                     mimetype:
 *                       type: string
 *                       example: video/mp4
 *                     size:
 *                       type: number
 *                       example: 9391
 *                     _id:
 *                       type: string
 *                       example: 6b12dd6721573cb1905b99f2
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2026-12-04T15:33:59.552Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2026-12-04T15:33:59.552Z"
 *                     __v:
 *                       type: number
 *                       example: 0
 *
 *       400:
 *         description: Bad request or missing video file
 *
 *       500:
 *         description: Internal server error
 */
router.post("/upload", uploadVideo.single("video"), uploadVideoController);
export default router;
//# sourceMappingURL=videoRoute.js.map