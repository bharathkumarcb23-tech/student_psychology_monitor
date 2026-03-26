export function validateBody(schema) {
  return (req, res, next) => {
    try {
      const result = schema.safeParse(req.body);
      if (!result.success) {
        const messages = result.error.errors.map(e => e.message).join('; ');
        return res.status(400).json({ error: 'Validation Error', message: messages });
      }
      req.validated = result.data;
      next();
    } catch (err) {
      next(err);
    }
  };
}
