/**
 * Donation Service
 * Uses separate Prisma queries (no @relation includes).
 * FK: donorId → users, donationId/treeId → donation_trees.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const notFound = () => {
  const e = new Error('Donation not found');
  e.status = 404;
  return e;
};

const userSelect = { id: true, name: true, email: true };
const treeSelect = { id: true, name: true, status: true };

async function enrichDonation(donation) {
  if (!donation) return null;
  const [donor, donationTrees] = await Promise.all([
    prisma.user.findUnique({ where: { id: donation.donorId }, select: userSelect }),
    prisma.donationTree.findMany({ where: { donationId: donation.id } }),
  ]);

  // fetch actual trees for the donation_trees links
  const treeIds = donationTrees.map(dt => dt.treeId);
  const trees = treeIds.length
    ? await prisma.tree.findMany({ where: { id: { in: treeIds } }, select: treeSelect })
    : [];
  const treeMap = Object.fromEntries(trees.map(t => [t.id, t]));

  return {
    ...donation,
    donor,
    donationTrees: donationTrees.map(dt => ({ ...dt, tree: treeMap[dt.treeId] || null })),
  };
}

async function enrichDonations(donations) {
  if (!donations.length) return [];

  const donorIds = [...new Set(donations.map(d => d.donorId).filter(Boolean))];
  const donationIds = donations.map(d => d.id);

  const [donors, allDonationTrees] = await Promise.all([
    donorIds.length ? prisma.user.findMany({ where: { id: { in: donorIds } }, select: userSelect }) : [],
    prisma.donationTree.findMany({ where: { donationId: { in: donationIds } } }),
  ]);

  const treeIds = [...new Set(allDonationTrees.map(dt => dt.treeId))];
  const trees = treeIds.length
    ? await prisma.tree.findMany({ where: { id: { in: treeIds } }, select: treeSelect })
    : [];

  const donorMap = Object.fromEntries(donors.map(u => [u.id, u]));
  const treeMap  = Object.fromEntries(trees.map(t => [t.id, t]));

  return donations.map(d => ({
    ...d,
    donor: donorMap[d.donorId] || null,
    donationTrees: allDonationTrees
      .filter(dt => dt.donationId === d.id)
      .map(dt => ({ ...dt, tree: treeMap[dt.treeId] || null })),
  }));
}

// ── CRUD ────────────────────────────────────────────────────────────────────

const create = async ({ donorId, amount, currency, treeCount, paymentRef, treeIds }) => {
  const donation = await prisma.$transaction(async (tx) => {
    const d = await tx.donation.create({
      data: {
        donorId,
        amount:     Number(amount),
        currency:   currency || 'INR',
        treeCount:  Number(treeCount || 1),
        paymentRef: paymentRef || null,
        status:     'success',
      },
    });
    if (treeIds && treeIds.length > 0) {
      await tx.donationTree.createMany({
        data: treeIds.map((treeId) => ({ donationId: d.id, treeId })),
        skipDuplicates: true,
      });
    }
    return d;
  });
  return enrichDonation(donation);
};

const getAll = async ({ status, donorId, search, page = 1, limit = 20 }) => {
  const where = {};
  if (status)  where.status  = status;
  if (donorId) where.donorId = donorId;
  if (search)  where.paymentRef = { contains: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.donation.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.donation.count({ where }),
  ]);

  const donations = await enrichDonations(rows);
  return { donations, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const getMy = async (donorId, { page = 1, limit = 20 } = {}) => {
  const where = { donorId };
  const skip = (Number(page) - 1) * Number(limit);
  const [rows, total] = await Promise.all([
    prisma.donation.findMany({ where, skip, take: Number(limit), orderBy: { createdAt: 'desc' } }),
    prisma.donation.count({ where }),
  ]);
  const donations = await enrichDonations(rows);
  return { donations, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

const getById = async (id, user) => {
  const donation = await prisma.donation.findUnique({ where: { id } });
  if (!donation) throw notFound();
  if (user.role === 'donor' && donation.donorId !== user.id) {
    const e = new Error('Access denied');
    e.status = 403;
    throw e;
  }
  return enrichDonation(donation);
};

const update = async (id, data, user) => {
  const donation = await prisma.donation.findUnique({ where: { id } });
  if (!donation) throw notFound();
  // Only admin/staff may update donations
  const updated = await prisma.donation.update({ where: { id }, data });
  return enrichDonation(updated);
};

const remove = async (id) => {
  const donation = await prisma.donation.findUnique({ where: { id } });
  if (!donation) throw notFound();
  await prisma.$transaction([
    prisma.donationTree.deleteMany({ where: { donationId: id } }),
    prisma.donation.delete({ where: { id } }),
  ]);
};

module.exports = { create, getAll, getMy, getById, update, remove };
