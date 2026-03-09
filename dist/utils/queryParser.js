"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPaginationMeta = exports.parseQuery = void 0;
/**
 * Parses the request query for pagination, sorting, and filtering according to Prisma's requirements.
 * Example Query: ?page=1&limit=10&sort=-createdAt,name&filter[status]=active&filter[role]=user
 */
const parseQuery = (req) => {
    // 1. Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;
    const take = limit;
    // 2. Sorting
    const sortParam = req.query.sort;
    const orderBy = [];
    if (sortParam) {
        const fields = sortParam.split(',');
        fields.forEach((field) => {
            const isDesc = field.startsWith('-');
            const fieldName = isDesc ? field.substring(1) : field;
            orderBy.push({ [fieldName]: isDesc ? 'desc' : 'asc' });
        });
    }
    else {
        // Default sort
        orderBy.push({ createdAt: 'desc' });
    }
    // 3. Filtering
    // Expects filters like: filter[status]=active
    const filtersParam = req.query.filter;
    const where = {};
    if (filtersParam && typeof filtersParam === 'object') {
        Object.keys(filtersParam).forEach((key) => {
            // Basic exact match. Can be extended for operators (gt, lt, in)
            where[key] = filtersParam[key];
        });
    }
    return { skip, take, orderBy, where };
};
exports.parseQuery = parseQuery;
const createPaginationMeta = (totalCount, page, limit) => {
    return {
        page,
        limit,
        total_count: totalCount,
        total_pages: Math.ceil(totalCount / limit),
    };
};
exports.createPaginationMeta = createPaginationMeta;
