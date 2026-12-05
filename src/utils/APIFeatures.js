class APIFeatures {
    query;
    queryString;
    constructor(query, queryString) {
        this.query = query;
        this.queryString = queryString;
    }
    filter() {
        const queryObj = { ...this.queryString };
        const excludedFields = ["page", "sort", "limit", "fields"];
        excludedFields.forEach((field) => delete queryObj[field]);
        this.query = this.query.find(queryObj);
        return this;
    }
    sort() {
        if (this.queryString.sort) {
            const sortBy = String(this.queryString.sort).split(",").join(" ");
            this.query = this.query.sort(sortBy);
        }
        else {
            this.query = this.query.sort("-createdAt");
        }
        return this;
    }
    limitFields() {
        if (this.queryString.fields) {
            const fields = String(this.queryString.fields)
                .split(",")
                .join(" ");
            this.query = this.query.select(fields);
        }
        else {
            this.query = this.query.select("-__v");
        }
        return this;
    }
    paginate() {
        const page = Math.max(1, Number(this.queryString.page) || 1);
        const limit = Math.max(1, Number(this.queryString.limit) || 100);
        const skip = (page - 1) * limit;
        this.query = this.query.skip(skip).limit(limit);
        return this;
    }
}
export default APIFeatures;
//# sourceMappingURL=APIFeatures.js.map