import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';

interface ExceptionResponseBody {
  message?: string | string[];
  error?: string;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const httpCtx = host.switchToHttp();
    const response = httpCtx.getResponse<Response>();
    const request = httpCtx.getRequest<Request>();

    const isHttpError = exception instanceof HttpException;
    const statusCode = isHttpError
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const { errorName, message } = this.extractErrorDetails(
      exception,
      statusCode,
    );

    const logLine = `${request.method} ${request.url} -> ${statusCode} (${errorName})`;
    if (statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        logLine,
        exception instanceof Error ? exception.stack : undefined,
      );
    } else {
      this.logger.warn(logLine);
    }

    response.status(statusCode).json({
      statusCode,
      error: errorName,
      message,
      method: request.method,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }

  private extractErrorDetails(
    exception: unknown,
    statusCode: number,
  ): { errorName: string; message: string | string[] } {
    if (!(exception instanceof HttpException)) {
      return {
        errorName: 'Internal Server Error',
        message: 'Terjadi kesalahan internal pada server',
      };
    }

    const rawResponse = exception.getResponse();
    if (typeof rawResponse === 'string') {
      return {
        errorName: HttpStatus[statusCode] ?? 'Http Exception',
        message: rawResponse,
      };
    }

    const body = rawResponse as ExceptionResponseBody;
    return {
      errorName: body.error ?? HttpStatus[statusCode] ?? 'Http Exception',
      message: body.message ?? exception.message,
    };
  }
}
