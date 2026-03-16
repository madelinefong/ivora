# IVORA — Wedding Smile Specialists

> Connect couples with local dentists for on-site teeth whitening at wedding venues.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | Supabase (PostgreSQL) |
| Payments | Stripe Checkout |
| Language | TypeScript |
| Fonts | Cormorant Garamond + DM Sans |

---

## Project Structure

```
ivora/
├── app/
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout with fonts
│   ├── globals.css               # Global styles + Tailwind
│   ├── dentists/
│   │   └── page.tsx              # Dentist signup form
│   ├── brides/
│   │   └── page.tsx              # Bride/couple signup form
│   ├── directory/
│   │   └── page.tsx              # Dentist directory
│   ├── booking/
│   │   └── page.tsx              # Multi-step booking flow
│   ├── checkout/
│   │   ├── page.tsx              # Checkout with Stripe
│   │   └── success/
│   │       └── page.tsx          # Post-payment confirmation
│   └── api/
│       ├── checkout/
│       │   ├── route.ts          # Stripe checkout session
│       │   └── webhook/
│       │       └── route.ts      # Stripe webhook handler
│       ├── dentists/
│       │   └── route.ts          # Dentists CRUD API
│       ├── brides/
│       │   └── route.ts          # Brides CRUD API
│       └── bookings/
│           └── route.ts          # Bookings CRUD API
├── components/
│   ├── Nav.tsx                   # Navigation bar
│   └── Footer.tsx                # Footer
├── lib/
│   ├── supabase.ts               # Supabase client + types
│   ├── stripe.ts                 # Stripe client
│   └── schema.sql                # Database schema
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

---

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo>
cd ivora
npm install
```

### 2. Set Up Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

Required variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** in your Supabase dashboard
3. Paste and run the contents of `lib/schema.sql`
4. This creates the `dentists`, `brides`, and `bookings` tables with RLS policies and sample data

### 4. Set Up Stripe

1. Create an account at [stripe.com](https://stripe.com)
2. Get your **Publishable Key** and **Secret Key** from the Stripe Dashboard
3. For webhooks (local development):
   ```bash
   # Install Stripe CLI
   stripe listen --forward-to localhost:3000/api/checkout/webhook
   ```
4. Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage with hero, how-it-works, pricing, testimonials |
| `/directory` | Browse all available dentists |
| `/booking` | 3-step booking flow (select dentist → details → review) |
| `/checkout` | Stripe payment page |
| `/checkout/success` | Post-payment confirmation |
| `/dentists` | Dentist signup/application form |
| `/brides` | Couple registration form |

---

## API Routes

| Endpoint | Methods | Description |
|---|---|---|
| `/api/dentists` | GET, POST | List/create dentists |
| `/api/brides` | GET, POST | List/create couples |
| `/api/bookings` | GET, POST, PATCH | Manage bookings |
| `/api/checkout` | POST | Create Stripe checkout session |
| `/api/checkout/webhook` | POST | Handle Stripe webhook events |

---

## Database Schema

### `dentists`
- `id`, `name`, `practice_name`, `email`, `phone`
- `city`, `state`, `zip`, `bio`
- `services[]`, `price_per_session`, `travel_radius_miles`
- `available`, `avatar_url`, `created_at`

### `brides`
- `id`, `name`, `partner_name`, `email`, `phone`
- `wedding_date`, `venue_name`, `venue_address`, `venue_city`, `venue_state`
- `guest_count`, `created_at`

### `bookings`
- `id`, `bride_id` (FK), `dentist_id` (FK)
- `wedding_date`, `venue_name`, `venue_address`
- `session_count`, `total_price`, `status`
- `stripe_payment_intent_id`, `notes`, `created_at`

---

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Set all environment variables in your Vercel project settings.

For Stripe webhooks in production, update the endpoint URL in your Stripe Dashboard to:
```
https://your-domain.com/api/checkout/webhook
```

---

## Color Palette

| Name | Hex | Usage |
|---|---|---|
| Ivory 50 | `#FDFBF7` | Page background |
| Blush 500 | `#D4796A` | Primary CTA, accents |
| Sage 500 | `#7D9366` | Success states, checks |
| Gold 400 | `#D4B96A` | Stars, decorative |
| Dark 900 | `#1A1614` | Text, dark sections |

---

## License

MIT
