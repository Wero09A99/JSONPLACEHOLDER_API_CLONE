import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Pagination = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const query = request.query;
    return {
      _page: query._page ? parseInt(query._page, 10) : 1,
      _limit: query._limit ? parseInt(query._limit, 10) : 10,
      _sort: query._sort,
      _order: query._order,
    };
  },
);
