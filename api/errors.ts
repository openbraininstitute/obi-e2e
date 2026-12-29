/** The errors an HTTP call can return. */

import { TaggedError } from 'better-result';

/** The request got no response: the host is unreachable or the timeout expired. */
export class NetworkError extends TaggedError('NetworkError')<{
  url: string;
  message: string;
  cause: unknown;
}> {}

/** The server answered with a status outside 200-299. */
export class HttpError extends TaggedError('HttpError')<{
  url: string;
  status: number;
  body: string;
  message: string;
}> {}

/** The response body is not valid JSON. */
export class ParseError extends TaggedError('ParseError')<{
  url: string;
  message: string;
  cause: unknown;
}> {}

/** Any error that `request` or `requestJson` can return. */
export type RequestError = NetworkError | HttpError | ParseError;

/** Formats an error as one short line for a test message. */
export function describe(error: RequestError): string {
  return error.match({
    NetworkError: (e) => `unreachable (${e.message})`,
    HttpError: (e) => `HTTP ${e.status}${e.body ? ` ${e.body.slice(0, 120)}` : ''}`,
    ParseError: (e) => `bad response (${e.message})`,
  });
}
