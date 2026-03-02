const { Router } = require('express');
const { createShortUrl, resolveShortUrl, listUrls } = require('../services/url.service');
const { urlValidationRules, shortCodeRules, validate } = require('../utils/validators');

const router = Router();

router.post('/urls', urlValidationRules, validate, async (req, res, next) => {
  try {
    const { url } = req.body;
    const result = await createShortUrl(url);

    return res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/urls', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));

    const result = await listUrls(page, limit);

    return res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/urls/:shortCode', shortCodeRules, validate, async (req, res, next) => {
  try {
    const result = await resolveShortUrl(req.params.shortCode);

    if (!result) {
      return res.status(404).json({
        success: false,
        error: 'Short URL not found',
      });
    }

    return res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
