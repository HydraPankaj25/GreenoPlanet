/**
 * Notification Service
 * No @relation includes. userId FK references users table.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const notFound = () => {
  const e = new Error('Notification not found');
  e.status = 404;
  return e;
};

const create = async ({ userId, title, message, type = 'info', link }) => {
  return prisma.notification.create({
    data: { userId, title, message, type, link: link || null },
  });
};

/** Admin: get all notifications with pagination + optional filters */
const getAll = async ({ userId, type, isRead, page = 1, limit = 20 } = {}) => {
  const where = {};
  if (userId !== undefined) where.userId = userId;
  if (type   !== undefined) where.type   = type;
  if (isRead !== undefined) where.isRead = isRead === 'true' || isRead === true;

  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.notification.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.notification.count({ where }),
  ]);
  return { notifications: rows, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

/** User: own notifications with pagination */
const getMy = async (userId, { page = 1, limit = 20 } = {}) => {
  const where = { userId };
  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.notification.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.notification.count({ where }),
  ]);
  return { notifications: rows, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const markRead = async (id, userId) => {
  const n = await prisma.notification.findFirst({ where: { id, userId } });
  if (!n) throw notFound();
  return prisma.notification.update({ where: { id }, data: { isRead: true } });
};

const markAllRead = async (userId) => {
  await prisma.notification.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });
};

const remove = async (id, userId) => {
  const n = await prisma.notification.findFirst({ where: { id, userId } });
  if (!n) throw notFound();
  await prisma.notification.delete({ where: { id } });
};

const removeAdmin = async (id) => {
  const n = await prisma.notification.findUnique({ where: { id } });
  if (!n) throw notFound();
  await prisma.notification.delete({ where: { id } });
};

module.exports = { create, getAll, getMy, markRead, markAllRead, remove, removeAdmin };
