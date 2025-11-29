import { Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common';

@Catch(HttpException)
export class HttpFilter implements ExceptionFilter {
  catch(e: HttpException) {
    Logger.log(
      `Error occurred ${e.getStatus()}: ${JSON.stringify(e.getResponse())}`
    );
  }
}
