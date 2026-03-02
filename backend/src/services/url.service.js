const { PrismaClient } = require('@prisma/client');
const { nanoid } = require('nanoid');
const { fetchMetadata } = require('./metadata.service');

const prisma = new PrismaClient();

async function createShortUrl(originalUrl) {
  // Check if this URL was already shortened
  const existing = await prisma.url.findFirst({
    where: { originalUrl },
    orderBy: { createdAt: 'desc' },
  });

  if (existing) {
    return formatResponse(existing);
  }

  const shortCode = nanoid(7);

  const metadata = await fetchMetadata(originalUrl);

  const record = await prisma.url.create({
    data: {
      shortCode,
      originalUrl,
      title: metadata.title,
      description: metadata.description,
      image: metadata.image,
    },
  });

  return formatResponse(record);
}

async function resolveShortUrl(shortCode) {
  const record = await prisma.url.findUnique({
    where: { shortCode },
  });

  if (!record) {
    return null;
  }

  prisma.url
    .update({
      where: { shortCode },
      data: { clicks: { increment: 1 } },
    })
    .catch((err) => console.error('Click increment error:', err));

  return formatResponse(record);
}

async function listUrls(page = 1, limit = 20) {
  const skip = (page - 1) * limit;

  const [urls, total] = await Promise.all([
    prisma.url.findMany({
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.url.count(),
  ]);

  return {
    data: urls.map(formatResponse),
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

function formatResponse(record) {
  const baseUrl = process.env.BASE_URL || 'http://localhost:3001';

  return {
    id: record.id,
    shortCode: record.shortCode,
    shortUrl: `${baseUrl}/r/${record.shortCode}`,
    originalUrl: record.originalUrl,
    metadata: {
      title: record.title,
      description: record.description,
      image: record.image,
    },
    clicks: record.clicks,
    createdAt: record.createdAt,
  };
}

module.exports = {
  createShortUrl,
  resolveShortUrl,
  listUrls,
};
