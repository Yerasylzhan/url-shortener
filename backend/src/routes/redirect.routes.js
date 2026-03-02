const { Router } = require('express');
const { resolveLink } = require('../services/link.service');

const router = Router();

router.get('/:shortCode', async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    if (shortCode === 'api') return next();

    const link = await resolveLink(shortCode);
    if (!link) {
      return res.status(404).json({
        success: false,
        error: 'Ссылка не найдена',
      });
    }

    return res.redirect(301, link.originalUrl);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
