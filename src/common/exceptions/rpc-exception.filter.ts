import { Catch, ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<{
      status: (code: number) => { json: (body: any) => void };
    }>();
    const rpcError = exception.getError();
    // const logger = new Logger('RpcExceptionFilter');
    if (
      typeof rpcError === 'object' &&
      rpcError !== null &&
      'status' in rpcError &&
      'message' in rpcError
    ) {
      const statusValue = (rpcError as { status?: unknown }).status;
      const status =
        typeof statusValue === 'number' && !Number.isNaN(statusValue)
          ? statusValue
          : 400;
      return response.status(status).json(rpcError);
    }
    response.status(400).json({
      statusCode: 400,
      message: rpcError,
    });
  }
}
