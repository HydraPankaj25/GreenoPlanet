/**
 * Campaign Service
 * No @relation includes. Trees linked by campaignId FK in trees table.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const notFound = () => {
  const e = new Error('Campaign not found');
  e.status = 404;
  return e;
};

const getAll = async ({ status, search, page = 1, limit = 20 } = {}) => {
  const where = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { name:        { contains: search } },
      { description: { contains: search } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.campaign.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.campaign.count({ where }),
  ]);

  return { campaigns: rows, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const getById = async (id) => {
  const campaign = await prisma.campaign.findUnique({ where: { id } });
  if (!campaign) throw notFound();

  // Manual join: fetch trees belonging to this campaign
  const trees = await prisma.tree.findMany({
    where: { campaignId: id },
    select: { id: true, name: true, status: true, species: true },
  });

  return { ...campaign, trees };
};

const create = async (data) => prisma.campaign.create({ data });

const update = async (id, data) => {
  const existing = await prisma.campaign.findUnique({ where: { id } });
  if (!existing) throw notFound();
  return prisma.campaign.update({ where: { id }, data });
};

const remove = async (id) => {
  const existing = await prisma.campaign.findUnique({ where: { id } });
  if (!existing) throw notFound();
  // Nullify campaignId references before deleting
  await prisma.$transaction([
    prisma.tree.updateMany({ where: { campaignId: id }, data: { campaignId: null } }),
    prisma.task.updateMany({ where: { campaignId: id }, data: { campaignId: null } }),
    prisma.campaign.delete({ where: { id } }),
  ]);
};

module.exports = { getAll, getById, create, update, remove };
