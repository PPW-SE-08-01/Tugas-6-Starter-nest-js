import { ArgumentsHost, HttpStatus, NotFoundException } from '@nestjs/common';
import { HttpExceptionFilter } from './http-exception.filter.js';

function createMockHost(method: string, url: string) {
  const json = vi.fn();
  const status = vi.fn().mockReturnValue({ json });
  const response = { status };
  const request = { method, url };

  const host = {
    switchToHttp: () => ({
      getResponse: () => response,
      getRequest: () => request,
    }),
  } as unknown as ArgumentsHost;

  return { host, status, json };
}

describe('HttpExceptionFilter', () => {
  const filter = new HttpExceptionFilter();

  it('formats HttpException with consistent error contract', () => {
    const { host, status, json } = createMockHost('GET', '/tasks/missing');
    filter.catch(new NotFoundException('Task tidak ditemukan'), host);

    expect(status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 404,
        error: 'Not Found',
        message: 'Task tidak ditemukan',
        method: 'GET',
        path: '/tasks/missing',
      }),
    );
  });

  it('formats unexpected errors as 500 Internal Server Error', () => {
    const { host, status, json } = createMockHost('POST', '/tasks');
    filter.catch(new Error('Unexpected failure'), host);

    expect(status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 500,
        error: 'Internal Server Error',
        method: 'POST',
        path: '/tasks',
      }),
    );
  });
});
