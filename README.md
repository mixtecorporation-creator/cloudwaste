# CloudWaste - Cloud Cost Waste Tracker

A full-stack B2B SaaS application that connects to AWS/Azure/GCP accounts, identifies idle/underutilized cloud resources, and helps companies save 20-40% on cloud bills.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes (serverless functions)
- **Database**: PostgreSQL (via Prisma ORM)
- **Authentication**: NextAuth.js (GitHub, Google, Email/Password)
- **Payments**: Stripe ($299/mo starter, $599/mo pro)
- **Charts**: Recharts
- **State**: React Query, Zustand
- **Email**: Resend
- **Hosting**: Vercel (frontend + API), Supabase (database)

## Features

### MVP Core Features

1. **Authentication & Onboarding**
   - Sign up/in with GitHub, Google, or Email
   - Company profile setup
   - 14-day free trial via Stripe

2. **Cloud Account Connection**
   - AWS (IAM role with read-only permissions)
   - Azure (Service Principal)
   - GCP (Service Account)
   - Encrypted credential storage (AES-256-GCM)

3. **Dashboard**
   - Total monthly spend (current month YTD)
   - Estimated waste detected ($ and %)
   - Top 5 cost-saving opportunities
   - Cost trend chart (last 30 days)
   - Resource utilization (CPU, memory, storage)

4. **Waste Detection**
   - EC2 instances with <10% CPU utilization
   - Unattached EBS volumes
   - Idle Elastic Load Balancers
   - Idle RDS instances
   - Unused Elastic IPs
   - Orphaned snapshots (90+ days)
   - S3 buckets with no access (90+ days)
   - Reserved instances expiring (<30 days)
   - Underutilized Kubernetes pods

5. **Reports & Alerts**
   - Weekly email summaries (Monday 9AM)
   - Slack integration (daily waste digest)
   - Custom alert rules
   - PDF report export

6. **Team & Permissions**
   - Admin, DevOps, Viewer roles
   - Invite team members
   - Audit trail

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe account
- GitHub/Google OAuth apps (for social login)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mixtecorporation-creator/cloudwaste.git
   cd cloudwaste
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment variables:
   ```bash
   cp .env.example .env
   ```

4. Fill in your environment variables in `.env`:
   - Database URL (PostgreSQL)
   - NextAuth secret and OAuth credentials
   - Stripe API keys
   - Resend API key
   - Encryption key

5. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

6. Run the development server:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

See `.env.example` for all required variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | NextAuth.js encryption secret |
| `NEXTAUTH_URL` | Application URL (http://localhost:3000) |
| `GITHUB_CLIENT_ID` | GitHub OAuth app ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth app secret |
| `GOOGLE_CLIENT_ID` | Google OAuth app ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth app secret |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_STARTER_PRICE_ID` | Stripe Starter plan price ID |
| `STRIPE_PRO_PRICE_ID` | Stripe Pro plan price ID |
| `RESEND_API_KEY` | Resend API key for emails |
| `ENCRYPTION_KEY` | 32-byte key for credential encryption |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, signup, pricing)
│   ├── (dashboard)/       # Authenticated pages
│   │   ├── dashboard/     # Main dashboard
│   │   ├── accounts/      # Cloud account management
│   │   ├── waste/         # Waste analysis
│   │   ├── reports/       # Reports
│   │   ├── alerts/        # Alert configuration
│   │   ├── team/          # Team management
│   │   ├── billing/       # Subscription & billing
│   │   └── settings/      # User settings
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── accounts/      # Cloud account CRUD
│   │   ├── waste/         # Waste item operations
│   │   ├── scan/          # Scan trigger
│   │   ├── reports/       # Report generation
│   │   ├── billing/       # Stripe integration
│   │   └── team/          # Team management
│   ├── onboarding/        # Onboarding flow
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/
│   ├── layout/            # Sidebar, topbar, dashboard layout
│   └── ui/                # shadcn/ui components
├── lib/                   # Utilities and business logic
│   ├── auth.ts            # NextAuth configuration
│   ├── auth-types.ts      # Type augmentations
│   ├── prisma.ts          # Prisma client singleton
│   ├── stripe.ts          # Stripe client
│   ├── encryption.ts      # AES-256-GCM encryption
│   ├── detection-engine.ts # Waste detection logic
│   ├── resend.ts          # Email templates
│   ├── api-utils.ts       # API route helpers
│   └── utils.ts           # General utilities
├── providers/             # React context providers
└── middleware.ts          # Route protection
```

## API Endpoints

### Auth
- `POST /api/auth/signup` - Create account
- `GET /api/auth/me` - Current user info

### Accounts
- `GET /api/accounts` - List cloud accounts
- `POST /api/accounts` - Connect new account
- `GET /api/accounts/[id]` - Account details
- `DELETE /api/accounts/[id]` - Disconnect account

### Waste
- `GET /api/waste` - List waste items (with filters)
- `GET /api/waste/[id]` - Waste item details
- `POST /api/waste/[id]/fix` - Generate fix command
- `POST /api/waste/[id]/ignore` - Ignore item
- `POST /api/scan` - Trigger scan

### Reports
- `GET /api/reports` - List reports
- `POST /api/reports` - Generate report
- `GET /api/reports/[id]` - Report details

### Billing
- `GET /api/billing` - Subscription status
- `POST /api/billing/checkout` - Create Stripe checkout
- `POST /api/billing/webhook` - Stripe webhook

### Team
- `GET /api/team` - List members
- `POST /api/team/invite` - Invite member
- `PATCH /api/team/[id]` - Update member role
- `DELETE /api/team/[id]` - Remove member

## Deployment

### Vercel (Frontend + API)

1. Push to GitHub
2. Import repo in Vercel
3. Set environment variables
4. Deploy

### Supabase (Database)

1. Create Supabase project
2. Run migrations:
   ```bash
   npx prisma migrate deploy
   ```

## License

MIT
