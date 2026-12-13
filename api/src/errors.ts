import type { ErrorRequestHandler } from "express";

export class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
export const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.too.large") {
    res.status(413).json({ error: "Send a JSON body under 16 KB." });
    return;
  }
  if (error.type === "entity.parse.failed") {
    res.status(400).json({ error: "Use valid JSON." });
    return;
  }
  if (error instanceof URIError) {
    res.status(400).json({ error: "Invalid URL encoding." });
    return;
  }
  const status = error instanceof HttpError ? error.status : 500;
  // Keep the real cause in the server logs; the client only sees a short message.
  if (status >= 500) console.error(error);
  res
    .status(status)
    .json({
      error:
        status === 500
          ? "The notebook database is unavailable."
          : error.message,
    });
};
