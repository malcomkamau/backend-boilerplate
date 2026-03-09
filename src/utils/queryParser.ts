import { Request } from 'express';

export interface PaginationMeta {
  page: number;
  limit: number;
  total_count: number;
  total_pages: number;
}

export interface ParsedQuery {
  skip: number;
  take: number;
  orderBy: Record<string, 'asc' | 'desc'>[];
  where: Record<string, any>;
}

/**
 * Parses the request query for pagination, sorting, and filtering according to Prisma's requirements.
 * Example Query: ?page=1&limit=10&sort=-createdAt,name&filter[status]=active&filter[role]=user
 */
export const parseQuery = (req: Request): ParsedQuery => {
  // 1. Pagination
  const page = parseInt(req.query.page as string, 10) || 1;
  const limit = parseInt(req.query.limit as string, 10) || 10;
  const skip = (page - 1) * limit;
  const take = limit;

  // 2. Sorting
  const sortParam = req.query.sort as string;
  const orderBy: Record<string, 'asc' | 'desc'>[] = [];
  if (sortParam) {
    const fields = sortParam.split(',');
    fields.forEach((field) => {
      const isDesc = field.startsWith('-');
      const fieldName = isDesc ? field.substring(1) : field;
      orderBy.push({ [fieldName]: isDesc ? 'desc' : 'asc' });
    });
  } else {
    // Default sort
    orderBy.push({ createdAt: 'desc' });
  }

  // 3. Filtering
  // Expects filters like: filter[status]=active
  const filtersParam = req.query.filter as Record<string, string>;
  const where: Record<string, any> = {};
  
  if (filtersParam && typeof filtersParam === 'object') {
    Object.keys(filtersParam).forEach((key) => {
      // Basic exact match. Can be extended for operators (gt, lt, in)
      where[key] = filtersParam[key];
    });
  }

  return { skip, take, orderBy, where };
};

export const createPaginationMeta = (totalCount: number, page: number, limit: number): PaginationMeta => {
  return {
    page,
    limit,
    total_count: totalCount,
    total_pages: Math.ceil(totalCount / limit),
  };
};
