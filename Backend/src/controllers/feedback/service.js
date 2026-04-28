/**
 * Feedback Service
 * No @relation includes. donorId → users, treeId → trees.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const notFound = () => {
  const e = new Error('Feedback not found');
  e.status = 404;
  return e;
};

const userSelect = { id: true, name: true };
const treeSelect = { id: true, name: true };

async function enrichFeedback(f) {
  if (!f) return null;
  const [donor, tree] = await Promise.all([
    prisma.user.findUnique({ where: { id: f.donorId }, select: userSelect }),
    f.treeId ? prisma.tree.findUnique({ where: { id: f.treeId }, select: treeSelect }) : null,
  ]);
  return { ...f, donor, tree };
}

async function enrichFeedbacks(feedbacks) {
  if (!feedbacks.length) return [];

  const donorIds = [...new Set(feedbacks.map(f => f.donorId).filter(Boolean))];
  const treeIds  = [...new Set(feedbacks.map(f => f.treeId).filter(Boolean))];

  const [donors, trees] = await Promise.all([
    donorIds.length ? prisma.user.findMany({ where: { id: { in: donorIds } }, select: userSelect }) : [],
    treeIds.length  ? prisma.tree.findMany({ where: { id: { in: treeIds  } }, select: treeSelect }) : [],
  ]);

  const donorMap = Object.fromEntries(donors.map(u => [u.id, u]));
  const treeMap  = Object.fromEntries(trees.map(t => [t.id, t]));

  return feedbacks.map(f => ({
    ...f,
    donor: donorMap[f.donorId] || null,
    tree:  f.treeId ? (treeMap[f.treeId] || null) : null,
  }));
}

const submit = async ({ donorId, treeId, rating, comment }) => {
  const f = await prisma.feedback.create({
    data: { donorId, treeId: treeId || null, rating: Number(rating), comment: comment || null },
  });
  return enrichFeedback(f);
};

const getAll = async ({ rating, treeId, donorId, search, page = 1, limit = 20 } = {}) => {
  const where = {};
  if (rating)  where.rating  = Number(rating);
  if (treeId)  where.treeId  = treeId;
  if (donorId) where.donorId = donorId;
  if (search)  where.comment = { contains: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.feedback.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.feedback.count({ where }),
  ]);

  const feedbacks = await enrichFeedbacks(rows);
  return { feedbacks, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const getMy = async (donorId, { page = 1, limit = 20 } = {}) => {
  const where = { donorId };
  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.feedback.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.feedback.count({ where }),
  ]);
  const feedbacks = await enrichFeedbacks(rows);
  return { feedbacks, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const getById = async (id) => {
  const f = await prisma.feedback.findUnique({ where: { id } });
  if (!f) throw notFound();
  return enrichFeedback(f);
};

const remove = async (id) => {
  const f = await prisma.feedback.findUnique({ where: { id } });
  if (!f) throw notFound();
  await prisma.feedback.delete({ where: { id } });
};

module.exports = { submit, getAll, getMy, getById, remove };
