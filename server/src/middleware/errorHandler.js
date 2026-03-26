export function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  if (status >= 500) {
    console.error('[ERROR]', err.stack || err);
  } else {
    console.warn('[WARN]', message);
  }
  res.status(status).json({
    error: status === 500 ? 'Server Error' : err.name || 'Error',
    message: status === 500 ? 'Something went wrong' : message,
  });
}

export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Not Found', message: `Route ${req.method} ${req.path} not found` });
}
