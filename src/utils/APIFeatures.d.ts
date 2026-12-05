import type { Query } from "mongoose";
declare class APIFeatures<T> {
    query: Query<T[], T>;
    private queryString;
    constructor(query: Query<T[], T>, queryString: Record<string, any>);
    filter(): this;
    sort(): this;
    limitFields(): this;
    paginate(): this;
}
export default APIFeatures;
//# sourceMappingURL=APIFeatures.d.ts.map