import type { ErrorRequestHandler } from "express";
import AppError from "../utils/AppError.js";

const handleCastErrorDB = (err: any) => {
    const message = `Invalid ${err.path}: ${err.value}`;
    return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (err: any) => {
    const field = Object.keys(err.keyValue)[0];

    if (!field) {
        return new AppError("Duplicate field value!", 400);
    }

    const value = err.keyValue[field];

    const message = `Duplicate value "${value}" for field "${field}". Please use another value!`;

    return new AppError(message, 400);
};

const handleValidationErrorDB = (err: any) => {
    const errors = Object.values(err.errors).map(
        (el: any) => el.message
    );

    const message = `Invalid input data. ${errors.join(". ")}`;

    return new AppError(message, 400);
};

const sendErrorDev = (err: any, res: any) => {
    res.status(err.statusCode || 500).json({
        status: err.status || "error",
        message: err.message,
        error: err,
        stack: err.stack,
    });
};

const sendErrorProd = (err: any, res: any) => {
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
        });
    }

    console.error("ERROR 💥", err);

    return res.status(500).json({
        status: "error",
        message: "Something went very wrong!",
    });
};

export const globaleErrorHandler: ErrorRequestHandler = (
    err: any,
    req,
    res,
    next
) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || "error";

    if (err.name === "CastError") {
        err = handleCastErrorDB(err);
    }

    if (err.code === 11000) {
        err = handleDuplicateFieldsDB(err);
    }

    if (err.name === "ValidationError") {
        err = handleValidationErrorDB(err);
    }

    if (process.env.NODE_ENV === "development") {
        sendErrorDev(err, res);
    } else {
        sendErrorProd(err, res);
    }
};
