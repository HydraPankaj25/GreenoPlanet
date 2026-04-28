/**
 * Tree Service
 * Uses separate Prisma queries to fetch related data (no @relation includes).
 * All linkage via FK columns: volunteerId, donorId, campaignId.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ── helpers ─────────────────────────────────────────────────────────────────

const notFound = () => {
  const e = new Error('Tree not found');
  e.status = 404;
  return e;
};

const userSelect = { id: true, name: true, email: true };
const campaignSelect = { id: true, name: true, status: true };

/** Enrich a single tree record with related data via separate queries */
async function enrichTree(tree) {
  if (!tree) return null;
  const [volunteer, donor, campaign, images, growthLogs] = await Promise.all([
    tree.volunteerId ? prisma.user.findUnique({ where: { id: tree.volunteerId }, select: userSelect }) : null,
    tree.donorId     ? prisma.user.findUnique({ where: { id: tree.donorId     }, select: userSelect }) : null,
    tree.campaignId  ? prisma.campaign.findUnique({ where: { id: tree.campaignId }, select: campaignSelect }) : null,
    prisma.treeImage.findMany({ where: { treeId: tree.id }, orderBy: { createdAt: 'asc' } }),
    prisma.growthLog.findMany({ where: { treeId: tree.id }, orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);
  return { ...tree, volunteer, donor, campaign, images, growthLogs };
}

/** Enrich a list of trees efficiently (batch-fetch related records) */
async function enrichTrees(trees) {
  if (!trees.length) return [];

  const volunteerIds = [...new Set(trees.map(t => t.volunteerId).filter(Boolean))];
  const donorIds     = [...new Set(trees.map(t => t.donorId).filter(Boolean))];
  const campaignIds  = [...new Set(trees.map(t => t.campaignId).filter(Boolean))];
  const treeIds      = trees.map(t => t.id);

  const [volunteers, donors, campaigns, images, growthLogs] = await Promise.all([
    volunteerIds.length ? prisma.user.findMany({ where: { id: { in: volunteerIds } }, select: userSelect }) : [],
    donorIds.length     ? prisma.user.findMany({ where: { id: { in: donorIds     } }, select: userSelect }) : [],
    campaignIds.length  ? prisma.campaign.findMany({ where: { id: { in: campaignIds } }, select: campaignSelect }) : [],
    prisma.treeImage.findMany({ where: { treeId: { in: treeIds } } }),
    prisma.growthLog.findMany({ where: { treeId: { in: treeIds } }, orderBy: { createdAt: 'desc' } }),
  ]);

  const volMap  = Object.fromEntries(volunteers.map(u => [u.id, u]));
  const donMap  = Object.fromEntries(donors.map(u => [u.id, u]));
  const camMap  = Object.fromEntries(campaigns.map(c => [c.id, c]));

  return trees.map(t => ({
    ...t,
    volunteer:  t.volunteerId ? volMap[t.volunteerId] || null : null,
    donor:      t.donorId     ? donMap[t.donorId]     || null : null,
    campaign:   t.campaignId  ? camMap[t.campaignId]  || null : null,
    images:     images.filter(i => i.treeId === t.id),
    growthLogs: growthLogs.filter(l => l.treeId === t.id).slice(0, 5),
  }));
}

// ── CRUD ────────────────────────────────────────────────────────────────────

const getAll = async ({ status, campaignId, volunteerId, donorId, search, page = 1, limit = 20 }) => {
  const where = {};
  if (status)      where.status      = status;
  if (campaignId)  where.campaignId  = campaignId;
  if (volunteerId) where.volunteerId = volunteerId;
  if (donorId)     where.donorId     = donorId;
  if (search) {
    where.OR = [
      { name:    { contains: search } },
      { species: { contains: search } },
      { address: { contains: search } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.tree.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.tree.count({ where }),
  ]);

  const trees = await enrichTrees(rows);
  return { trees, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const getMy = async (user) => {
  const where = user.role === 'volunteer'
    ? { volunteerId: user.id }
    : { donorId: user.id };
  const rows = await prisma.tree.findMany({ where, orderBy: { createdAt: 'desc' } });
  return enrichTrees(rows);
};

const getById = async (id) => {
  const tree = await prisma.tree.findUnique({ where: { id } });
  if (!tree) throw notFound();
  // Full enrichment with all growth logs and images for detail view
  const [volunteer, donor, campaign, images, growthLogs] = await Promise.all([
    tree.volunteerId ? prisma.user.findUnique({ where: { id: tree.volunteerId }, select: userSelect }) : null,
    tree.donorId     ? prisma.user.findUnique({ where: { id: tree.donorId     }, select: userSelect }) : null,
    tree.campaignId  ? prisma.campaign.findUnique({ where: { id: tree.campaignId }, select: campaignSelect }) : null,
    prisma.treeImage.findMany({ where: { treeId: id }, orderBy: { createdAt: 'asc' } }),
    prisma.growthLog.findMany({ where: { treeId: id }, orderBy: { createdAt: 'desc' } }),
  ]);
  return { ...tree, volunteer, donor, campaign, images, growthLogs };
};

const create = async (data) => {
  const tree = await prisma.tree.create({ data });
  return enrichTree(tree);
};

const update = async (id, data) => {
  const existing = await prisma.tree.findUnique({ where: { id } });
  if (!existing) throw notFound();
  const tree = await prisma.tree.update({ where: { id }, data });
  return enrichTree(tree);
};

const remove = async (id) => {
  const existing = await prisma.tree.findUnique({ where: { id } });
  if (!existing) throw notFound();
  // Cascade-delete related records manually (no Prisma onDelete)
  await prisma.$transaction([
    prisma.treeImage.deleteMany({ where: { treeId: id } }),
    prisma.growthLog.deleteMany({ where: { treeId: id } }),
    prisma.donationTree.deleteMany({ where: { treeId: id } }),
    prisma.task.updateMany({ where: { treeId: id }, data: { treeId: null } }),
    prisma.tree.delete({ where: { id } }),
  ]);
};

const updateStatus = async (id, status) => {
  const existing = await prisma.tree.findUnique({ where: { id } });
  if (!existing) throw notFound();
  const tree = await prisma.tree.update({ where: { id }, data: { status } });
  return enrichTree(tree);
};

const addImage = async (treeId, url, caption) => {
  const existing = await prisma.tree.findUnique({ where: { id: treeId } });
  if (!existing) throw notFound();
  return prisma.treeImage.create({ data: { treeId, url, caption: caption || null } });
};

const getImages = async (treeId) => {
  const existing = await prisma.tree.findUnique({ where: { id: treeId } });
  if (!existing) throw notFound();
  return prisma.treeImage.findMany({ where: { treeId }, orderBy: { createdAt: 'asc' } });
};

const addGrowthLog = async (treeId, loggedById, heightCm, note) => {
  const existing = await prisma.tree.findUnique({ where: { id: treeId } });
  if (!existing) throw notFound();
  await prisma.tree.update({ where: { id: treeId }, data: { heightCm } });
  return prisma.growthLog.create({ data: { treeId, loggedById, heightCm, note: note || null } });
};

const getGrowthLogs = async (treeId) => {
  const existing = await prisma.tree.findUnique({ where: { id: treeId } });
  if (!existing) throw notFound();
  return prisma.growthLog.findMany({ where: { treeId }, orderBy: { createdAt: 'desc' } });
};

module.exports = {
  getAll, getMy, getById, create, update, remove,
  updateStatus, addImage, getImages, addGrowthLog, getGrowthLogs,
};
