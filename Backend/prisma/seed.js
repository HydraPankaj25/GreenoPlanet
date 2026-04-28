/**
 * prisma/seed.js
 * Seeds the database with one user for each role + sample campaigns, trees, and tasks.
 * Run: node prisma/seed.js
 */

require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Green Planet database...\n');

  // ── Users ──────────────────────────────────────────────────
  const hash = await bcrypt.hash('password123', 12);

  const [superAdmin, staff, volunteer, donor] = await Promise.all([
    prisma.user.upsert({
      where:  { email: 'admin@greenplanet.org' },
      update: {},
      create: { name: 'Super Admin', email: 'admin@greenplanet.org',    password: hash, role: 'super_admin', region: 'HQ' },
    }),
    prisma.user.upsert({
      where:  { email: 'staff@greenplanet.org' },
      update: {},
      create: { name: 'Meera Sharma',  email: 'staff@greenplanet.org',   password: hash, role: 'staff',       region: 'Rajasthan Zone' },
    }),
    prisma.user.upsert({
      where:  { email: 'volunteer@greenplanet.org' },
      update: {},
      create: { name: 'Aarav Kumar',   email: 'volunteer@greenplanet.org', password: hash, role: 'volunteer',   region: 'Jaipur' },
    }),
    prisma.user.upsert({
      where:  { email: 'donor@greenplanet.org' },
      update: {},
      create: { name: 'Priya Gupta',   email: 'donor@greenplanet.org',   password: hash, role: 'donor',        region: 'Mumbai' },
    }),
  ]);
  console.log('✅ Users created');

  // ── Campaign ───────────────────────────────────────────────
  const campaign = await prisma.campaign.upsert({
    where:  { id: 'campaign-seed-001' },
    update: {},
    create: {
      id:          'campaign-seed-001',
      name:        'Rajasthan Green Drive',
      description: 'Planting 500 trees across Rajasthan by June 2024.',
      target:      500,
      planted:     342,
      status:      'active',
      startDate:   new Date('2024-01-01'),
      endDate:     new Date('2024-06-30'),
    },
  });
  console.log('✅ Campaign created');

  // ── Trees ──────────────────────────────────────────────────
  const tree1 = await prisma.tree.upsert({
    where:  { id: 'tree-seed-001' },
    update: {},
    create: {
      id:          'tree-seed-001',
      name:        'Neem Tree',
      species:     'Azadirachta indica',
      status:      'healthy',
      lat:         26.9124,
      lng:         75.7873,
      address:     'Jaipur – Sector 12, Rajasthan',
      heightCm:    142,
      volunteerId: volunteer.id,
      donorId:     donor.id,
      campaignId:  campaign.id,
    },
  });

  const tree2 = await prisma.tree.upsert({
    where:  { id: 'tree-seed-002' },
    update: {},
    create: {
      id:          'tree-seed-002',
      name:        'Banyan Tree',
      species:     'Ficus benghalensis',
      status:      'growing',
      lat:         28.0229,
      lng:         73.3119,
      address:     'Bikaner, Rajasthan',
      heightCm:    63,
      volunteerId: volunteer.id,
      donorId:     donor.id,
      campaignId:  campaign.id,
    },
  });
  console.log('✅ Trees created');

  // ── Growth Logs ────────────────────────────────────────────
  await prisma.growthLog.createMany({
    data: [
      { treeId: tree1.id, loggedById: volunteer.id, heightCm: 30,  note: 'Planted successfully' },
      { treeId: tree1.id, loggedById: volunteer.id, heightCm: 85,  note: 'Growing well after rains' },
      { treeId: tree1.id, loggedById: volunteer.id, heightCm: 142, note: 'Very healthy, canopy forming' },
    ],
    skipDuplicates: true,
  });
  console.log('✅ Growth logs created');

  // ── Tasks ──────────────────────────────────────────────────
  await prisma.task.createMany({
    data: [
      {
        title:        'Plant 5 Neem Trees',
        description:  'Use sandy soil mix. Water daily for 2 weeks.',
        status:       'in_progress',
        priority:     'high',
        dueDate:      new Date('2024-04-26'),
        volunteerId:  volunteer.id,
        assignedById: staff.id,
        campaignId:   campaign.id,
        treeId:       tree1.id,
      },
      {
        title:        'Water and measure saplings',
        description:  'Record height in cm. Upload photos after.',
        status:       'pending',
        priority:     'medium',
        dueDate:      new Date('2024-04-27'),
        volunteerId:  volunteer.id,
        assignedById: staff.id,
        campaignId:   campaign.id,
        treeId:       tree2.id,
      },
    ],
    skipDuplicates: true,
  });
  console.log('✅ Tasks created');

  // ── Donation ───────────────────────────────────────────────
  const donation = await prisma.donation.create({
    data: {
      donorId:   donor.id,
      amount:    5000,
      currency:  'INR',
      status:    'success',
      treeCount: 2,
      paymentRef: `PAY-SEED-${Date.now()}`,
    },
  });
  await prisma.donationTree.createMany({
    data: [
      { donationId: donation.id, treeId: tree1.id },
      { donationId: donation.id, treeId: tree2.id },
    ],
    skipDuplicates: true,
  });
  console.log('✅ Donation created');

  // ── Notifications ──────────────────────────────────────────
  await prisma.notification.createMany({
    data: [
      { userId: donor.id,     title: '🌳 Tree Planted!',   message: 'Your Neem Tree has been planted in Jaipur.',  type: 'success' },
      { userId: volunteer.id, title: '📋 New Task!',       message: 'You have a new task: Plant 5 Neem Trees.',    type: 'info'    },
    ],
    skipDuplicates: true,
  });
  console.log('✅ Notifications created');

  // ── CMS Sections ───────────────────────────────────────────
  await Promise.all([
    prisma.cmsSection.upsert({ where: { section: 'hero' },   update: {}, create: { section: 'hero',   title: 'Plant a Tree, Build a Legacy', subtitle: 'Join thousands of donors and volunteers making India greener.', isVisible: true } }),
    prisma.cmsSection.upsert({ where: { section: 'stats' },  update: {}, create: { section: 'stats',  title: 'Our Impact',                  subtitle: '10,000+ trees planted across 15 states.',                      isVisible: true } }),
    prisma.cmsSection.upsert({ where: { section: 'about' },  update: {}, create: { section: 'about',  title: 'About Green Planet',          subtitle: 'We connect donors, volunteers, and nature.',                   isVisible: true } }),
  ]);
  console.log('✅ CMS sections created');

  console.log('\n🎉 Seeding complete!\n');
  console.log('─────────────────────────────────────────────────────');
  console.log('  Test Credentials (password: password123)');
  console.log('─────────────────────────────────────────────────────');
  console.log('  Super Admin : admin@greenplanet.org');
  console.log('  Staff       : staff@greenplanet.org');
  console.log('  Volunteer   : volunteer@greenplanet.org');
  console.log('  Donor       : donor@greenplanet.org');
  console.log('─────────────────────────────────────────────────────\n');
}

main()
  .catch((e) => { console.error('❌ Seed failed:', e); process.exit(1); })
  .finally(() => prisma.$disconnect());
