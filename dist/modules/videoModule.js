import { Schema, model } from "mongoose";
const videoSchema = new Schema({
    filename: {
        type: String,
        required: [true, "Filename is required"],
        trim: true,
    },
    originalName: {
        type: String,
        required: [true, "Original name is required"],
        trim: true,
    },
    url: {
        type: String,
        required: [true, "Video URL is required"],
    },
    mimetype: {
        type: String,
        required: [true, "Mimetype is required"],
    },
    size: {
        type: Number,
        required: true,
        min: [1, "Video size must be greater than zero"],
    },
}, {
    timestamps: true,
});
export const Video = model("Video", videoSchema);
//# sourceMappingURL=videoModule.js.map