/**
 * CMS Service
 * No relations — CmsSection is standalone.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAll = async () =>
  prisma.cmsSection.findMany({ orderBy: { section: 'asc' } });

const getBySection = async (section) => {
  const s = await prisma.cmsSection.findUnique({ where: { section } });
  if (!s) {
    const e = new Error('CMS section not found');
    e.status = 404;
    throw e;
  }
  return s;
};

const update = async (section, data) => {
  return prisma.cmsSection.upsert({
    where:  { section },
    update: data,
    create: { section, ...data },
  });
};

module.exports = { getAll, getBySection, update };
