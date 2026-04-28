<div align="center">

<img src="https://img.shields.io/badge/Green%20Trust-Platform-2d6a4f?style=for-the-badge&logo=leaflet&logoColor=white" alt="Green Trust Platform" />

# 🌱 Green Trust Platform

**Connecting Donors, Volunteers & Management to Drive Real Environmental Change**

[![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)](https://www.mongodb.com/atlas)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[🌐 Live Demo](#) · [📖 Docs](#) · [🐛 Report Bug](issues) · [✨ Request Feature](issues)

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Objectives](#-objectives)
- [Tech Stack](#-tech-stack)
- [User Roles](#-user-roles)
- [Core Modules](#-core-modules)
- [Database Design](#-database-design)
- [RBAC](#-role-based-access-control)
- [API Endpoints](#-api-endpoints)
- [UI Pages](#-ui-pages)
- [Workflow](#-donation-workflow)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌍 Overview

**Green Trust Platform** is a full-stack web application designed to support environmental sustainability through tree plantation initiatives. It creates a transparent, accountable ecosystem that connects:

| Role | Description |
|------|-------------|
| 💰 **Donors** | Fund tree plantations and track their impact in real-time |
| 👷 **Volunteers** | Plant and maintain trees, update growth logs |
| 🧑‍💼 **Staff** | Manage operations, assign tasks, monitor progress |
| 🛠️ **Super Admin** | Control website content, users, and system settings |

> Every donation plants a tree. Every tree is tracked, photographed, and reported back — building genuine trust between donors and the organization.

---

## 🎯 Objectives

- 🌿 Promote environmental sustainability through measurable impact
- 🔍 Provide full transparency in donations and tree assignments
- 📍 Enable real-time tree tracking with location visualization
- 🤝 Build lasting trust between donors and the organization
- 📊 Deliver actionable analytics for admins and staff

---

## 🧱 Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| [Next.js](https://nextjs.org/) | 16.2.4 | React framework with SSR/SSG |
| [React](https://react.dev/) | 19.x | Component-based UI |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first styling |
| [Motion](https://motion.dev/) | 12.x | Animations & micro-interactions |
| [Axios / React Query](https://tanstack.com/query) | Latest | API data fetching |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| [Node.js](https://nodejs.org/) | LTS | Runtime environment |
| [Express.js](https://expressjs.com/) | Latest | REST API framework |
| [JWT](https://jwt.io/) | Latest | Authentication tokens |
| [Joi / Zod](https://zod.dev/) | Latest | Input validation |

### Database
| Technology | Purpose |
|-----------|---------|
| [MongoDB Atlas](https://www.mongodb.com/atlas) | Primary database (recommended) |
| [Mongoose](https://mongoosejs.com/) | ODM for MongoDB |

### Integrations
| Service | Purpose |
|---------|---------|
| 🗺️ Google Maps API | Tree location visualization & navigation |
| 💳 Razorpay / Stripe | Secure payment processing |
| ☁️ Cloudinary / AWS S3 | Tree image uploads & storage |
| 🔔 Firebase / AWS SNS | Push & SMS notifications |

---

## 👥 User Roles

### 🛠️ Super Admin
- Manage website banners & homepage CMS sections
- Full user management (create, update, delete, assign roles)
- View platform-wide analytics and reports
- Configure system settings

### 🧑‍💼 Staff
- Assign plantation tasks to volunteers
- Monitor plantation progress across all trees
- Manage donor relationships and campaigns
- Handle feedback and escalations

### 👷 Volunteer
- View personally assigned tasks and tree locations
- Update tree status:
  - 🌱 **Not Planted** → 🌿 **Growing** → 💧 **Needs Water** → ✅ **Healthy**
- Upload tree images and add growth logs
- Mark tasks as In Progress / Completed

### 💰 Donor
- Donate to fund tree plantations (single or bulk)
- Track real-time status of their sponsored tree(s)
- View tree location on an interactive map
- Receive milestone notifications (planted, growing, healthy)
- Submit ratings and feedback

---

## 🧩 Core Modules

### 1. 🔐 Authentication
- JWT-based stateless authentication
- Role-Based Access Control (RBAC) middleware
- Secure password hashing with bcrypt
- Token refresh & session management

### 2. 👤 User Management
- Full CRUD operations for all user types
- Admin role assignment and revocation
- User profile management with avatar uploads

### 3. 🌳 Tree Management

```json
{
  "tree_id": "UUID",
  "name": "Neem Tree",
  "species": "Azadirachta indica",
  "location": {
    "lat": 28.61,
    "lng": 77.23,
    "address": "New Delhi, India"
  },
  "status": "not_planted | planted | growing | needs_water | healthy",
  "assigned_volunteer": "user_id",
  "donor_id": "user_id",
  "images": ["url1", "url2"],
  "growth_logs": [
    { "date": "2024-01-01", "note": "Tree planted successfully", "height_cm": 30 }
  ],
  "created_at": "2024-01-01T00:00:00Z"
}
```

### 4. 💰 Donation Module
- Donate for individual or multiple trees
- Razorpay / Stripe payment gateway integration
- Automatic tree assignment post-payment
- Donation receipts and transaction history

### 5. 📋 Task Management

```json
{
  "task_id": "UUID",
  "volunteer_id": "user_id",
  "tree_id": "tree_id",
  "title": "Plant and photograph the Neem tree",
  "due_date": "2024-01-15",
  "status": "pending | in_progress | completed",
  "notes": "Water daily for first week"
}
```

### 6. 🌿 Tree Tracking System
- Real-time status updates from volunteers
- Growth monitoring with photo timeline
- Milestone alerts sent to donors automatically

### 7. 🔔 Notification System

**Triggers:**
- ✅ Tree successfully planted
- 📈 Status updated (growing / healthy)
- 💧 Water required alert

**Channels:**
| Channel | Service |
|---------|---------|
| 📧 Email | NodeMailer / SendGrid |
| 📱 SMS | AWS SNS / Twilio |
| 🔔 Push | Firebase Cloud Messaging |

### 8. ⭐ Feedback System

```json
{
  "feedback_id": "UUID",
  "donor_id": "user_id",
  "tree_id": "tree_id",
  "rating": 5,
  "comment": "Amazing initiative! I can see my tree growing!",
  "created_at": "2024-06-01T10:00:00Z"
}
```

### 9. 🖥️ CMS (Content Management System)
- Super Admin controls homepage banners
- Dynamic section editing without code deployment
- Campaign creation and management

### 10. 📍 Location Tracking
- Google Maps integration for all tree locations
- Cluster visualization for large-scale plantations
- Turn-by-turn navigation support for volunteers

---

## 🧮 Database Design

### Users Collection
| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | Primary key |
| `name` | String | Full name |
| `email` | String | Unique email address |
| `password` | String | Hashed password |
| `role` | Enum | `super_admin \| staff \| volunteer \| donor` |
| `avatar` | String | Profile image URL |
| `created_at` | Date | Registration timestamp |

### Trees Collection
| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | Primary key |
| `name` | String | Tree species name |
| `status` | Enum | Current health status |
| `location` | Object | `{ lat, lng, address }` |
| `donor_id` | ObjectId | Ref → Users |
| `volunteer_id` | ObjectId | Ref → Users |
| `images` | Array | Cloudinary image URLs |
| `growth_logs` | Array | Timestamped log entries |

### Donations Collection
| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | Primary key |
| `donor_id` | ObjectId | Ref → Users |
| `amount` | Number | Donation amount (INR/USD) |
| `tree_ids` | Array | Assigned tree references |
| `payment_id` | String | Gateway transaction ID |
| `status` | Enum | `pending \| success \| failed` |

### Tasks Collection
| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | Primary key |
| `volunteer_id` | ObjectId | Ref → Users |
| `tree_id` | ObjectId | Ref → Trees |
| `status` | Enum | `pending \| in_progress \| completed` |
| `due_date` | Date | Task deadline |
| `notes` | String | Additional instructions |

---

## 🔐 Role-Based Access Control

| Permission | Super Admin | Staff | Volunteer | Donor |
|-----------|:-----------:|:-----:|:---------:|:-----:|
| Manage Users | ✅ | ❌ | ❌ | ❌ |
| Manage CMS | ✅ | ❌ | ❌ | ❌ |
| View Analytics | ✅ | ✅ | ❌ | ❌ |
| Assign Tasks | ✅ | ✅ | ❌ | ❌ |
| Update Tree Status | ✅ | ✅ | ✅ | ❌ |
| View Own Trees | ✅ | ✅ | ✅ | ✅ |
| Make Donations | ❌ | ❌ | ❌ | ✅ |
| Submit Feedback | ❌ | ❌ | ❌ | ✅ |

---

## 🔄 API Endpoints

### Authentication
```
POST   /api/auth/register          # Register a new user
POST   /api/auth/login             # Login and receive JWT
POST   /api/auth/refresh           # Refresh access token
POST   /api/auth/logout            # Invalidate session
```

### Users
```
GET    /api/users                  # List all users (Admin)
GET    /api/users/:id              # Get user profile
PUT    /api/users/:id              # Update user details
DELETE /api/users/:id              # Delete user (Admin)
```

### Trees
```
GET    /api/trees                  # List all trees (with filters)
GET    /api/trees/:id              # Get single tree details
POST   /api/trees                  # Create new tree record
PUT    /api/trees/:id/status       # Update tree status
POST   /api/trees/:id/images       # Upload tree image
POST   /api/trees/:id/logs         # Add growth log entry
```

### Donations
```
POST   /api/donate                 # Initiate a donation
GET    /api/donations/:user_id     # Get donor's donation history
GET    /api/donations/verify/:id   # Verify payment status
```

### Tasks
```
POST   /api/tasks/assign           # Assign task to volunteer
GET    /api/tasks/:volunteer_id    # Get volunteer's tasks
PUT    /api/tasks/:id/status       # Update task status
```

### Notifications
```
GET    /api/notifications          # Get user notifications
PUT    /api/notifications/:id/read # Mark notification as read
```

---

## 🖥️ UI Pages

### Public Pages
| Page | Route | Description |
|------|-------|-------------|
| 🏠 Home | `/` | Hero, mission, stats, campaigns CTA |
| ℹ️ About | `/about` | Story, team, impact numbers |
| 🌳 Campaigns | `/campaigns` | Active tree drives |
| 💸 Donate | `/donate` | Payment flow |
| 📞 Contact | `/contact` | Inquiry form |
| 🛠️ Services | `/services` | Platform services |

### Dashboard Pages
| Role | Page | Access |
|------|------|--------|
| 🛠️ Admin | `/dashboard/admin` | CMS, analytics, user management |
| 🧑‍💼 Staff | `/dashboard/staff` | Task assignment, monitoring |
| 👷 Volunteer | `/dashboard/volunteer` | Assigned trees, status updates |
| 💰 Donor | `/dashboard/donor` | Donation history, tree tracking, feedback |
  
---

## 🔄 Donation Workflow

```
1. 💰 Donor makes a donation via Razorpay/Stripe
        ↓
2. 🌳 Tree is auto-assigned to the donor
        ↓
3. 📋 Volunteer receives a new task notification
        ↓
4. 👷 Volunteer plants the tree & uploads photo
        ↓
5. 📈 Tree status updated → "Planted" → "Growing" → "Healthy"
        ↓
6. 🔔 Donor receives real-time notification at every milestone
        ↓
7. ⭐ Donor submits feedback & rating
```

---

## 📁 Project Structure

```
Green Planet/
│
├── 📁 Frontend/                    # Next.js Application
│   ├── 📁 app/                     # App Router pages
│   │   ├── page.js                 # Homepage
│   │   ├── layout.js               # Root layout
│   │   ├── globals.css             # Global styles
│   │   ├── 📁 about/               # About page
│   │   ├── 📁 campaigns/           # Campaigns page
│   │   ├── 📁 contact/             # Contact page
│   │   └── 📁 services/            # Services page
│   │
│   ├── 📁 components/              # Reusable React components
│   │   ├── 📁 home/                # Homepage sections
│   │   ├── 📁 layout/              # Navbar, Footer
│   │   └── 📁 ui/                  # Shared UI components
│   │
│   ├── 📁 public/                  # Static assets
│   ├── package.json
│   └── next.config.mjs
│
├── 📁 Backend/                     # Node.js + Express API
│   ├── 📁 models/                  # Mongoose schemas
│   │   ├── User.js
│   │   ├── Tree.js
│   │   ├── Donation.js
│   │   └── Task.js
│   │
│   ├── 📁 controllers/             # Business logic
│   │   ├── authController.js
│   │   ├── treeController.js
│   │   ├── donationController.js
│   │   └── taskController.js
│   │
│   ├── 📁 routes/                  # Express route definitions
│   │   ├── auth.js
│   │   ├── trees.js
│   │   ├── donations.js
│   │   └── tasks.js
│   │
│   ├── 📁 middleware/              # Auth, RBAC, validation
│   │   ├── auth.js
│   │   └── rbac.js
│   │
│   ├── 📁 config/                  # DB & environment config
│   │   └── db.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `>= 18.x`
- npm `>= 9.x`
- MongoDB Atlas account (or local MongoDB)
- Razorpay / Stripe account (for payments)
- Google Maps API key

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/green-trust-platform.git
cd green-trust-platform
```

### 2. Frontend Setup

```bash
cd Frontend
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_google_maps_api_key
NEXT_PUBLIC_RAZORPAY_KEY=your_razorpay_key_id
```

Start the development server:

```bash
npm run dev
# Frontend runs on http://localhost:3000
```

### 3. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/green-trust
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Payment
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret

# Notifications
FIREBASE_SERVER_KEY=your_firebase_key
```

Start the backend server:

```bash
npm run dev
# API runs on http://localhost:5000
```

---

## 🌐 Deployment

| Layer | Platform | Notes |
|-------|----------|-------|
| 🖥️ Frontend | [Vercel](https://vercel.com) | Automatic CI/CD from GitHub |
| ⚙️ Backend | [Render](https://render.com) / AWS EC2 | Node.js web service |
| 🗄️ Database | [MongoDB Atlas](https://www.mongodb.com/atlas) | Free M0 tier available |
| 🖼️ Media | [Cloudinary](https://cloudinary.com) | Image upload & optimization |

```bash
# Build frontend for production
cd Frontend && npm run build
```

---

## 🔮 Future Enhancements

- 🤖 **AI Plantation Recommendations** — Suggest optimal tree species based on soil and climate data
- 📊 **Advanced Analytics Dashboard** — Carbon offset calculators, impact reports
- 📡 **IoT-Based Tree Monitoring** — Integrate soil sensors for automated health tracking
- ⛓️ **Blockchain Transparency** — Immutable donation and plantation records
- 📱 **Mobile App** — React Native companion app for volunteers and donors
- 🌍 **Multi-language Support** — i18n for regional accessibility

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'feat: add AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct.

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 📢 Conclusion

Green Trust Platform bridges the gap between environmental intent and real-world action. By connecting donors with volunteers through a transparent, tech-driven ecosystem, every rupee donated becomes a verifiable, trackable tree in the ground.

> *"We don't just plant trees. We build trust."* 🌱

---

<div align="center">

Made with 💚 for a Greener Planet

**[⬆ Back to Top](#-green-trust-platform)**

</div>
