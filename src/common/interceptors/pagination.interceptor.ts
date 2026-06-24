import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Response } from 'express';

@Injectable()
export class PaginationInterceptor<T>
  implements NestInterceptor<{ data: T[]; total: number; page: number; limit: number }, T[]>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<T[]> {
    return next.handle().pipe(
      map((result) => {
        if (result && typeof result === 'object' && 'data' in result && 'total' in result) {
          const response = context.switchToHttp().getResponse<Response>();
          response.setHeader('X-Total-Count', result.total);
          response.setHeader('X-Page', result.page);
          response.setHeader('X-Limit', result.limit);
          return result.data;
        }
        return result;
      }),
    );
  }
}
