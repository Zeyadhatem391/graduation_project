import { type Document } from "mongoose";
export type SignCategory = "social" | "family" | "verbs" | "traits" | "places" | "home" | "health" | "jobs" | "religion" | "numbers" | "letters";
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
export declare const Signals: import("mongoose").Model<ISignals, {}, {}, {}, Document<unknown, {}, ISignals, {}, import("mongoose").DefaultSchemaOptions> & ISignals & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ISignals & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=signalsModule.d.ts.map