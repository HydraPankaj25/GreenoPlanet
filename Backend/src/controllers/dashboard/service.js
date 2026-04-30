/**
 * Dashboard Service
 * Aggregates data for specific role dashboards.
 * No @relation includes — uses separate queries.
 */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const analyticsService = require('../analytics/service');

const getDonorDashboard = async (donorId) => {
  // My Trees
  const trees = await prisma.tree.findMany({
    where: { donorId },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  // Recent Donations
  const donations = await prisma.donation.findMany({
    where: { donorId, status: 'success' },
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  // Recent Activities (Growth logs for donor's trees)
  const treeIds = trees.map(t => t.id);
  const activities = treeIds.length ? await prisma.growthLog.findMany({
    where: { treeId: { in: treeIds } },
    orderBy: { createdAt: 'desc' },
    take: 5,
  }) : [];

  // Fetch users for activities
  const userIds = activities.map(a => a.loggedById);
  const users = userIds.length ? await prisma.user.findMany({ where: { id: { in: userIds } } }) : [];
  const userMap = Object.fromEntries(users.map(u => [u.id, u.name]));
  const treeMap = Object.fromEntries(trees.map(t => [t.id, t.name]));

  // KPIs
  const allDonations = await prisma.donation.aggregate({
    where: { donorId, status: 'success' },
    _sum: { amount: true },
    _count: true,
  });

  const healthyTreesCount = await prisma.tree.count({
    where: { donorId, status: 'healthy' }
  });

  const totalTrees = await prisma.tree.count({ where: { donorId } });

  return {
    kpis: {
      totalTrees,
      totalDonated: allDonations._sum.amount || 0,
      healthyTrees: healthyTreesCount,
      co2Saved: (totalTrees * 21).toFixed(0),
    },
    myTrees: trees,
    recentDonations: donations,
    activities: activities.map(a => ({
      text: `Growth log added for ${treeMap[a.treeId] || 'Tree'}: ${a.heightCm}cm`,
      time: a.createdAt,
      color: '#22c55e',
      icon: '📸',
    }))
  };
};

const getVolunteerDashboard = async (volunteerId) => {
  const [tasks, treesAssigned, recentLogs] = await Promise.all([
    prisma.task.findMany({
      where: { volunteerId },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.tree.findMany({
      where: { volunteerId },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.growthLog.findMany({
      where: { loggedById: volunteerId },
      orderBy: { createdAt: 'desc' },
      take: 5,
    })
  ]);

  const treeIds = recentLogs.map(l => l.treeId);
  const logTrees = treeIds.length ? await prisma.tree.findMany({ where: { id: { in: treeIds } } }) : [];
  const treeMap = Object.fromEntries(logTrees.map(t => [t.id, t.name]));

  const totalTasks = await prisma.task.count({ where: { volunteerId } });
  const completedTasks = await prisma.task.count({ where: { volunteerId, status: 'completed' } });
  const treesPlanted = await prisma.tree.count({ where: { volunteerId, status: { not: 'not_planted' } } });

  return {
    kpis: {
      totalTasks,
      completedTasks,
      treesPlanted,
      assignedTrees: await prisma.tree.count({ where: { volunteerId } }),
    },
    myTasks: tasks,
    upcomingTrees: treesAssigned,
    activities: recentLogs.map(a => ({
      text: `Logged growth for ${treeMap[a.treeId] || 'Tree'}: ${a.heightCm}cm`,
      time: a.createdAt,
      color: '#3b82f6',
      icon: '📏',
    }))
  };
};

const getAdminDashboard = async () => {
  const [overview, recentDonations, recentUsers] = await Promise.all([
    analyticsService.overview(),
    prisma.donation.findMany({
      where: { status: 'success' },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: { id: true, name: true, email: true, role: true, createdAt: true }
    })
  ]);

  const donorIds = recentDonations.map(d => d.donorId);
  const donors = donorIds.length ? await prisma.user.findMany({ where: { id: { in: donorIds } }, select: { id: true, name: true, email: true } }) : [];
  const donorMap = Object.fromEntries(donors.map(u => [u.id, u]));

  const enrichedDonations = recentDonations.map(d => ({
    ...d,
    donor: donorMap[d.donorId] || null
  }));

  return {
    overview,
    recentDonations: enrichedDonations,
    recentUsers,
  };
};

module.exports = {
  getDonorDashboard,
  getVolunteerDashboard,
  getAdminDashboard
};
