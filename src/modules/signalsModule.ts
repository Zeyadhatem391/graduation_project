
import { Schema, model, type Document } from "mongoose";

export type SignCategory =
    | "social"
    | "family"
    | "verbs"
    | "traits"
    | "places"
    | "home"
    | "health"
    | "jobs"
    | "religion"
    | "numbers"
    | "letters";

export interface ISignals extends Document {
    signalId: number;
    ar: string;
    label: string;
    en: string;
    cat: SignCategory;
    aliases: string[];
    videoUrl: string;
    posterUrl: string;
}

const signalsSchema = new Schema<ISignals>(
    {
        signalId: {
            type: Number,
            required: true,
            unique: true,
        },

        ar: {
            type: String,
            required: true,
            trim: true,
        },

        label: {
            type: String,
            required: true,
            trim: true,
        },

        en: {
            type: String,
            required: true,
            trim: true,
        },

        cat: {
            type: String,
            enum: [
                "social",
                "family",
                "verbs",
                "traits",
                "places",
                "home",
                "health",
                "jobs",
                "religion",
                "numbers",
                "letters",
            ],
            required: true,
            trim: true,
        },

        aliases: {
            type: [String],
            default: [],
        },

        videoUrl: {
            type: String,
            required: true,
        },

        posterUrl: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export const Signals = model<ISignals>("Signal", signalsSchema);
