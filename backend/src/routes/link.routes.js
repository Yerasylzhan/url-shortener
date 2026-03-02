const { Router } = require('express');
const { body, validationResult } = require('express-validator');
const { isValidUrl } = require('../utils/validate');
const { createLink, getRecentLinks } = require('../services/link.service');

const router = Router();

const BASE_URL = process.env.BASE_URL || 'http://localhost:3001';

router.post(
  '/',
  body('url')
    .trim()
    .notEmpty()
    .withMessage('URL обязателен')
    .custom((v) => {
      if (!isValidUrl(v)) throw new Error('Некорректный URL (нужен http:// или https://)');
      return true;
    }),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array().map((e) => e.msg),
        });
      }

      const link = await createLink(req.body.url);

      return res.status(201).json({
        success: true,
        data: {
          id: link.id,
          shortCode: link.shortCode,
          shortUrl: `${BASE_URL}/${link.shortCode}`,
          originalUrl: link.originalUrl,
          title: link.title,
          description: link.description,
          image: link.image,
          clicks: link.clicks,
          createdAt: link.createdAt,
        },
      });
    } catch (err) {
      next(err);
    }
  },
);

router.get('/', async (_req, res, next) => {
  try {
    const links = await getRecentLinks();
    res.json({
      success: true,
      data: links.map((l) => ({
        ...l,
        shortUrl: `${BASE_URL}/${l.shortCode}`,
      })),
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
