/**
 * Task Service
 * Uses separate Prisma queries to fetch related data (no @relation includes).
 * FK columns: volunteerId, assignedById, treeId, campaignId.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const notFound = () => {
  const e = new Error('Task not found');
  e.status = 404;
  return e;
};

const userSelect = { id: true, name: true, email: true };
const treeSelect = { id: true, name: true, status: true, address: true };
const campaignSelect = { id: true, name: true };

async function enrichTask(task) {
  if (!task) return null;
  const [volunteer, assignedBy, tree, campaign] = await Promise.all([
    task.volunteerId  ? prisma.user.findUnique({ where: { id: task.volunteerId  }, select: userSelect }) : null,
    task.assignedById ? prisma.user.findUnique({ where: { id: task.assignedById }, select: userSelect }) : null,
    task.treeId       ? prisma.tree.findUnique({ where: { id: task.treeId       }, select: treeSelect }) : null,
    task.campaignId   ? prisma.campaign.findUnique({ where: { id: task.campaignId }, select: campaignSelect }) : null,
  ]);
  return { ...task, volunteer, assignedBy, tree, campaign };
}

async function enrichTasks(tasks) {
  if (!tasks.length) return [];

  const volunteerIds  = [...new Set(tasks.map(t => t.volunteerId).filter(Boolean))];
  const assignerIds   = [...new Set(tasks.map(t => t.assignedById).filter(Boolean))];
  const treeIds       = [...new Set(tasks.map(t => t.treeId).filter(Boolean))];
  const campaignIds   = [...new Set(tasks.map(t => t.campaignId).filter(Boolean))];

  const [volunteers, assigners, trees, campaigns] = await Promise.all([
    volunteerIds.length ? prisma.user.findMany({ where: { id: { in: volunteerIds } }, select: userSelect }) : [],
    assignerIds.length  ? prisma.user.findMany({ where: { id: { in: assignerIds  } }, select: userSelect }) : [],
    treeIds.length      ? prisma.tree.findMany({ where: { id: { in: treeIds      } }, select: treeSelect }) : [],
    campaignIds.length  ? prisma.campaign.findMany({ where: { id: { in: campaignIds } }, select: campaignSelect }) : [],
  ]);

  const volMap = Object.fromEntries(volunteers.map(u => [u.id, u]));
  const asgMap = Object.fromEntries(assigners.map(u => [u.id, u]));
  const treeMap = Object.fromEntries(trees.map(t => [t.id, t]));
  const camMap  = Object.fromEntries(campaigns.map(c => [c.id, c]));

  return tasks.map(t => ({
    ...t,
    volunteer:  t.volunteerId  ? volMap[t.volunteerId]   || null : null,
    assignedBy: t.assignedById ? asgMap[t.assignedById]  || null : null,
    tree:       t.treeId       ? treeMap[t.treeId]       || null : null,
    campaign:   t.campaignId   ? camMap[t.campaignId]    || null : null,
  }));
}

// ── CRUD ────────────────────────────────────────────────────────────────────

const getAll = async ({ status, priority, volunteerId, campaignId, treeId, search, page = 1, limit = 20 }) => {
  const where = {};
  if (status)      where.status      = status;
  if (priority)    where.priority    = priority;
  if (volunteerId) where.volunteerId = volunteerId;
  if (campaignId)  where.campaignId  = campaignId;
  if (treeId)      where.treeId      = treeId;
  if (search)      where.title       = { contains: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.task.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.task.count({ where }),
  ]);

  const tasks = await enrichTasks(rows);
  return { tasks, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const getMy = async (volunteerId, { page = 1, limit = 20 } = {}) => {
  const where = { volunteerId };
  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.task.findMany({ where, skip, take: Number(limit), orderBy: { dueDate: 'asc' } }),
    prisma.task.count({ where }),
  ]);
  const tasks = await enrichTasks(rows);
  return { tasks, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const getById = async (id) => {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw notFound();
  return enrichTask(task);
};

const create = async (data, assignedById) => {
  const task = await prisma.task.create({ data: { ...data, assignedById } });
  return enrichTask(task);
};

const update = async (id, data) => {
  const existing = await prisma.task.findUnique({ where: { id } });
  if (!existing) throw notFound();
  const task = await prisma.task.update({ where: { id }, data });
  return enrichTask(task);
};

const updateStatus = async (id, status, userId, role) => {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw notFound();
  if (role === 'volunteer' && task.volunteerId !== userId) {
    const e = new Error('You can only update status of your own tasks');
    e.status = 403;
    throw e;
  }
  const updated = await prisma.task.update({ where: { id }, data: { status } });
  return enrichTask(updated);
};

const remove = async (id) => {
  const existing = await prisma.task.findUnique({ where: { id } });
  if (!existing) throw notFound();
  await prisma.task.delete({ where: { id } });
};

module.exports = { getAll, getMy, getById, create, update, updateStatus, remove };
