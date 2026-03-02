const { nanoid } = require('nanoid');
const prisma = require('../prisma');
const { fetchMetadata } = require('./og.service');

/**
 * @param {string} originalUrl
 * @returns {Promise<import('@prisma/client').Link>}
 */
async function createLink(originalUrl) {
  const existing = await prisma.link.findFirst({
    where: { originalUrl },
  });
  if (existing) return existing;

  const shortCode = nanoid(8);
  const metadata = await fetchMetadata(originalUrl);

  const link = await prisma.link.create({
    data: {
      shortCode,
      originalUrl,
      title: metadata.title,
      description: metadata.description,
      image: metadata.image,
    },
  });

  return link;
}

/**
 * @param {string} shortCode
 * @returns {Promise<import('@prisma/client').Link | null>}
 */
async function resolveLink(shortCode) {
  const link = await prisma.link.findUnique({
    where: { shortCode },
  });
  if (!link) return null;

  // fire-and-forget: обновляем счётчик кликов
  prisma.link
    .update({ where: { id: link.id }, data: { clicks: { increment: 1 } } })
    .catch(() => {});

  return link;
}

/**
 * @param {number} limit
 * @returns {Promise<import('@prisma/client').Link[]>}
 */
async function getRecentLinks(limit = 20) {
  return prisma.link.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
  });
}

module.exports = { createLink, resolveLink, getRecentLinks };
