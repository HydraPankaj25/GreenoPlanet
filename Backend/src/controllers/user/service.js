const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

const userSelect = {
  id: true, name: true, email: true, role: true,
  phone: true, region: true, avatar: true, isActive: true, createdAt: true,
};

const getAll = async ({ role, search, page = 1, limit = 20 }) => {
  const where = {};
  if (role)   where.role = role;
  if (search) where.OR  = [
    { name:  { contains: search } },
    { email: { contains: search } },
  ];
  const [users, total] = await Promise.all([
    prisma.user.findMany({ where, select: userSelect, skip: (page - 1) * limit, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.user.count({ where }),
  ]);
  return { users, total, page: Number(page), limit: Number(limit) };
};

const getById = async (id) => {
  const user = await prisma.user.findUnique({ where: { id }, select: userSelect });
  if (!user) { const e = new Error('User not found'); e.status = 404; throw e; }
  return user;
};

const update = async (id, data) => {
  if (data.password) data.password = await bcrypt.hash(data.password, 12);
  delete data.role; // role change handled separately
  const user = await prisma.user.update({ where: { id }, data, select: userSelect });
  return user;
};

const remove = async (id) => {
  await prisma.user.delete({ where: { id } });
};

const changeRole = async (id, role) => {
  const user = await prisma.user.update({ where: { id }, data: { role }, select: userSelect });
  return user;
};

module.exports = { getAll, getById, update, remove, changeRole };
