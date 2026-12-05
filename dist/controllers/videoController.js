import { catchError } from "../utils/catchError.js";
import { Video } from "../modules/videoModule.js";
export const uploadVideoController = catchError(async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            status: "fail",
            message: "Please upload a video",
        });
    }
    const video = await Video.create({
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: `/uploads/videos/${req.file.filename}`,
        mimetype: req.file.mimetype,
        size: req.file.size,
    });
    res.status(201).json({
        status: "success",
        message: "Video uploaded successfully",
        video,
    });
});
//# sourceMappingURL=videoController.js.map