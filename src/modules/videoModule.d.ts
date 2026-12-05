import { type Document } from "mongoose";
export interface IVideo extends Document {
    filename: string;
    originalName: string;
    url: string;
    mimetype: string;
    size: number;
}
export declare const Video: import("mongoose").Model<IVideo, {}, {}, {}, Document<unknown, {}, IVideo, {}, import("mongoose").DefaultSchemaOptions> & IVideo & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IVideo & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=videoModule.d.ts.map