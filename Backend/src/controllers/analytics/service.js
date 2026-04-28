/**
 * Analytics Service
 * No @relation includes — uses separate queries and manual counting.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const overview = async () => {
  const [totalUsers, totalTrees, donationAgg, totalCampaigns, byRole, byTreeStatus] = await Promise.all([
    prisma.user.count(),
    prisma.tree.count(),
    prisma.donation.aggregate({ _sum: { amount: true }, _count: true }),
    prisma.campaign.count(),
    prisma.user.groupBy({ by: ['role'], _count: { id: true } }),
    prisma.tree.groupBy({ by: ['status'], _count: { id: true } }),
  ]);

  return {
    totalUsers,
    totalTrees,
    totalDonations: {
      count:  donationAgg._count,
      amount: donationAgg._sum.amount || 0,
    },
    totalCampaigns,
    usersByRole:   Object.fromEntries(byRole.map(r => [r.role, r._count.id])),
    treesByStatus: Object.fromEntries(byTreeStatus.map(s => [s.status, s._count.id])),
  };
};

const treeStats = async () => {
  const [byStatus, byCampaign, avgHeight] = await Promise.all([
    prisma.tree.groupBy({ by: ['status'],     _count: { id: true } }),
    prisma.tree.groupBy({ by: ['campaignId'], _count: { id: true } }),
    prisma.tree.aggregate({ _avg: { heightCm: true } }),
  ]);
  return { byStatus, byCampaign, avgHeightCm: avgHeight._avg.heightCm };
};

const volunteerStats = async ({ page = 1, limit = 20 } = {}) => {
  const skip = (Number(page) - 1) * Number(limit);

  // Fetch volunteers
  const [volunteers, total] = await Promise.all([
    prisma.user.findMany({
      where: { role: 'volunteer' },
      select: { id: true, name: true, region: true },
      skip, take: Number(limit),
      orderBy: { createdAt: 'desc' },
    }),
    prisma.user.count({ where: { role: 'volunteer' } }),
  ]);

  if (!volunteers.length) {
    return { stats: [], total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
  }

  const volunteerIds = volunteers.map(v => v.id);

  // Batch-fetch trees planted and tasks assigned
  const [trees, tasks] = await Promise.all([
    prisma.tree.findMany({
      where: { volunteerId: { in: volunteerIds } },
      select: { id: true, volunteerId: true, status: true },
    }),
    prisma.task.findMany({
      where: { volunteerId: { in: volunteerIds } },
      select: { id: true, volunteerId: true, status: true },
    }),
  ]);

  const stats = volunteers.map(v => ({
    id:           v.id,
    name:         v.name,
    region:       v.region,
    treesPlanted: trees.filter(t => t.volunteerId === v.id).length,
    tasksTotal:   tasks.filter(t => t.volunteerId === v.id).length,
    tasksDone:    tasks.filter(t => t.volunteerId === v.id && t.status === 'completed').length,
  }));

  return { stats, total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) };
};

module.exports = { overview, treeStats, volunteerStats };
