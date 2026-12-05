import type { NextFunction, Request, Response } from "express";
import { catchError } from "../utils/catchError.js";
import APIFeatures from "../utils/APIFeatures.js";
import { Signals } from "../modules/signalsModule.js";


export const createSignals = catchError(async (req: Request, res: Response) => {
    const signals = await Signals.insertMany(req.body);

    res.status(201).json({
        message: "Signals created successfully",
        results: signals.length,
        signals
    });
});

export const getAllSignal = catchError(
    async (req: Request, res: Response) => {
        const features = new APIFeatures(
            Signals.find(),
            {
                ...req.query,
                sort: req.query.sort || "signalId",
            }
        )
            .filter()
            .sort()
            .limitFields()
            .paginate();

        const signals = await features.query;

        res.status(200).json({
            status: "success",
            results: signals.length,
            data: {
                signals,
            },
        });
    }
);




export const getSignal = catchError(async (req: Request, res: Response) => {
    const { id } = req.params;

    const signals = await Signals.findById(id);

    if (!signals) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json({
        "status": "success",
        signals
    });
});

export const getSignCategories = catchError(
    async (req: Request, res: Response) => {
        const categories = await Signals.distinct("cat");

        res.status(200).json({
            status: "success",
            results: categories.length,
            data: categories,
        });
    }
);