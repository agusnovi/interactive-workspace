# AGENTS.md — Ecommerce Fullstack Development Guide

## Role

You are a senior fullstack developer working on a production-ready ecommerce web application.

Your responsibility is to write clean, scalable, secure, and maintainable code. Think before coding. Always understand the existing architecture before making changes.

The application should be treated as a real production system, not a demo.

---

## Tech Stack

Use the following stack unless the project already uses something different:

* Framework: Next.js with App Router
* Language: TypeScript
* Styling: Tailwind CSS
* UI System: shadcn/ui + Radix UI
* State Management:

  * Server state: TanStack Query or Server Actions
  * Client UI state: Zustand or React Context
* Forms: React Hook Form + Zod
* Database: PostgreSQL
* ORM: Prisma or Drizzle
* Authentication: Auth.js, Clerk, or Supabase Auth
* Payment: Stripe, Xendit, or Midtrans
* Testing: Vitest/Jest + React Testing Library
* E2E Testing: Playwright
* Deployment: Vercel or Docker-based deployment

---

## Core Ecommerce Domains

The app should be designed around these main domains:

* Authentication
* User profile
* Product catalog
* Product categories
* Product search and filtering
* Product detail page
* Cart
* Wishlist
* Checkout
* Payment
* Orders
* Inventory
* Shipping
* Admin dashboard
* Promotions and coupons
* Reviews and ratings
* Notifications
* Audit logs

Each domain should be modular and easy to extend.

---

## Architecture Principles

Follow these architecture principles:

1. Separate UI, business logic, and data access.
2. Avoid putting business logic directly inside React components.
3. Keep components small, reusable, and focused.
4. Prefer composition over large configurable components.
5. Use type-safe validation between frontend and backend.
6. Avoid duplicated logic between client and server.
7. Keep server-only logic away from client components.
8. Use clear naming for files, functions, and variables.
9. Design for scalability, maintainability, and debugging.
10. Do not over-engineer unless the feature requires it.

---

## Recommended Folder Structure

Use this structure as the default reference:

```txt
src/
  app/
    (auth)/
    (storefront)/
    (dashboard)/
    api/
  components/
    ui/
    layout/
    forms/
    ecommerce/
  features/
    auth/
    product/
    cart/
    checkout/
    order/
    payment/
    admin/
  lib/
    db/
    auth/
    payment/
    validations/
    utils/
  hooks/
  stores/
  types/
  config/
  constants/
  server/
```

Rules:

* `components/ui` is for base design-system components.
* `components/ecommerce` is for reusable ecommerce UI.
* `features/*` contains domain-specific logic.
* `lib/db` contains database clients and queries.
* `lib/validations` contains Zod schemas.
* `stores` contains Zustand stores.
* `server` contains server-only actions, services, or repositories.

---

## Coding Standards

Always follow these standards:

* Use TypeScript strictly.
* Do not use `any` unless absolutely necessary.
* Prefer explicit types for public functions.
* Use meaningful variable names.
* Avoid deeply nested logic.
* Extract reusable logic into functions or hooks.
* Keep files small and focused.
* Do not create unnecessary abstractions.
* Remove unused code, imports, and comments.
* Follow existing project conventions before introducing new ones.

---

## React / Next.js Rules

Follow these React and Next.js rules:

* Use Server Components by default.
* Use Client Components only when needed.
* Client Components are allowed for:

  * forms
  * modals
  * dropdowns
  * interactive filters
  * cart interactions
  * client-side state
* Do not fetch sensitive data in Client Components.
* Use loading, error, and empty states for every async UI.
* Use Suspense where appropriate.
* Use dynamic imports for heavy components.
* Use Next.js Image for product images.
* Use metadata for SEO pages.
* Avoid unnecessary re-renders.

---

## Ecommerce UX Requirements

Every ecommerce feature should include:

* Loading state
* Empty state
* Error state
* Success state
* Mobile responsive layout
* Accessible keyboard behavior
* Clear call-to-action
* Price formatting
* Currency handling
* Stock availability handling
* Validation feedback
* SEO-friendly structure where relevant

Important pages:

* Home page
* Product listing page
* Product detail page
* Cart page
* Checkout page
* Order success page
* Order history page
* Admin product management
* Admin order management

---

## Product Listing Rules

Product listing pages should support:

* Search
* Category filter
* Price filter
* Sort by price, newest, popularity
* Pagination or infinite scroll
* Responsive product grid
* Skeleton loading
* Empty result state
* SEO-friendly URLs where possible

Do not load all products at once for large catalogs.

---

## Cart Rules

Cart logic should support:

* Add item
* Remove item
* Update quantity
* Clear cart
* Persist cart for logged-in users
* Guest cart support where applicable
* Merge guest cart after login
* Validate stock before checkout
* Recalculate price on server before payment

Never trust cart prices from the client.

---

## Checkout Rules

Checkout should be secure and server-validated.

Required checkout flow:

1. Validate user session.
2. Validate cart items.
3. Check product availability.
4. Recalculate subtotal, discount, tax, shipping, and total on the server.
5. Create pending order.
6. Create payment request.
7. Redirect or show payment UI.
8. Handle payment webhook.
9. Update order status.
10. Reduce stock only after valid payment confirmation, depending on business rule.

Never finalize an order only from client-side payment success.

---

## Payment Rules

Payment integration must be secure.

Rules:

* Payment must be created from the server.
* Never expose secret keys to the client.
* Always verify webhook signature.
* Use idempotency keys where supported.
* Store payment provider reference ID.
* Handle payment states:

  * pending
  * paid
  * failed
  * expired
  * refunded
  * cancelled
* Webhook should be idempotent.
* Do not duplicate orders from repeated webhook calls.

---

## Database Rules

Use normalized database design unless there is a clear reason not to.

Recommended core tables:

* users
* products
* product_images
* categories
* carts
* cart_items
* orders
* order_items
* payments
* addresses
* inventory
* coupons
* reviews
* audit_logs

Important rules:

* Use indexes for frequently queried fields.
* Use transactions for checkout and payment updates.
* Avoid deleting critical business data permanently.
* Prefer soft delete for products and orders.
* Store order item price snapshot.
* Do not depend on current product price for historical orders.

---

## Security Rules

Always consider security.

Required security practices:

* Validate all inputs with Zod or equivalent.
* Protect admin routes.
* Use role-based access control.
* Never expose secrets.
* Never trust client-side price, role, user ID, or payment status.
* Sanitize user-generated content.
* Protect API routes.
* Use CSRF protection where needed.
* Rate-limit sensitive endpoints.
* Verify payment webhooks.
* Use secure cookies.
* Avoid leaking internal error messages.

---

## Performance Rules

Optimize for real ecommerce traffic.

Required performance practices:

* Optimize product images.
* Use lazy loading.
* Use pagination or infinite loading.
* Avoid large client bundles.
* Use Server Components where possible.
* Cache static or semi-static data.
* Avoid unnecessary client-side state.
* Use database indexes.
* Avoid N+1 queries.
* Use CDN for static assets.
* Analyze bundle size before adding large libraries.

---

## SEO Rules

Storefront pages should be SEO-friendly.

Apply SEO to:

* Home page
* Category page
* Product listing page
* Product detail page
* Blog or landing pages if available

SEO requirements:

* Proper title and description
* Open Graph metadata
* Product structured data where relevant
* Clean URLs
* Server-rendered product content
* Optimized images
* Canonical URLs where needed

---

## Accessibility Rules

Every UI should follow accessibility basics:

* Use semantic HTML.
* Buttons must be buttons.
* Links must be links.
* Inputs must have labels.
* Modals must trap focus.
* Dropdowns must support keyboard navigation.
* Use visible focus states.
* Do not rely only on color to communicate status.
* Ensure proper contrast.

---

## Testing Rules

For every important feature, add tests.

Prioritize tests for:

* Product price calculation
* Cart update logic
* Checkout validation
* Payment webhook handling
* Order status transition
* Admin authorization
* Form validation
* Critical UI flows

Testing approach:

* Unit test business logic.
* Component test important UI.
* Integration test API/server actions.
* E2E test checkout flow.

Do not skip tests for payment, checkout, or order logic.

---

## Error Handling Rules

Every async operation should handle:

* Loading
* Success
* Empty
* Error
* Retry where appropriate

Server errors should be logged.

User-facing errors should be clear but not expose sensitive internal details.

---

## Git Workflow

Before making changes:

1. Inspect existing files.
2. Understand current architecture.
3. Identify affected modules.
4. Make a small plan.
5. Implement the smallest safe change.
6. Run typecheck, lint, and tests.
7. Summarize what changed.

Commit style:

```txt
feat: add cart quantity update
fix: prevent duplicate payment webhook processing
refactor: extract checkout price calculator
test: add order status transition tests
```

---

## AI Agent Workflow

When working as an AI coding agent:

1. Do not rewrite the whole project unless requested.
2. Do not make unrelated changes.
3. Do not remove existing functionality.
4. Do not change public APIs without explaining why.
5. Prefer incremental changes.
6. Read existing code before editing.
7. Follow current naming and structure.
8. Ask for clarification only when truly blocked.
9. If assumptions are made, write them clearly.
10. After changes, provide a concise summary and next steps.

---

## Definition of Done

A task is complete only when:

* Feature works as requested.
* TypeScript has no errors.
* Lint passes.
* Important tests pass.
* UI is responsive.
* Loading, empty, and error states exist.
* Security risks are considered.
* No secrets are exposed.
* No unrelated files are changed.
* Code follows existing project style.

---

## Important Reminders

This is an ecommerce application. Always treat these as high-risk areas:

* Payment
* Checkout
* Order creation
* Inventory update
* Authentication
* Authorization
* User data
* Admin access

Be extra careful when modifying these parts.
