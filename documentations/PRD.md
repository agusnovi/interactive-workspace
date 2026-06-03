# Workfrom Product Requirements Document

## Summary
Workfrom is a premium ecommerce rental experience for remote workers and teams who need delivered workspace equipment in Bali and Chiang Mai. The first release uses dummy data, a cinematic one-viewport landing page, a 2D interactive workspace builder, and a mock checkout flow.

The application is built with Next.js App Router, Tailwind CSS, Vercel deployment readiness, local video assets, and query-param-driven URLs so every major page can be opened directly.

## Goals
- Let users choose a rental location and delivery date from a premium landing page.
- Let users switch display currency between USD, IDR, and THB.
- Let users access How It Works and Login pages from the landing header.
- Let users build a rental workspace by adding, moving, scaling, and removing catalog items.
- Keep selected canvas items reflected in the price summary and checkout detail.
- Support direct URL access for landing, workspace, and checkout state through query params.
- Ship a polished 2D builder now while keeping the workspace module ready for future 3D expansion inspired by `blueprint3d-modern`.

## Audience
- Remote workers landing in Bali or Chiang Mai.
- Founders and small teams setting up temporary workspaces.
- Digital nomads renting apartments, villas, or coworking rooms.

## Routes and Query Params
- `/`
  - Optional params: `location`, `deliveryDate`, `currency`.
  - Renders the cinematic landing page.
- `/how-it-works`
  - Explains the order flow in clear steps.
- `/login`
  - Prototype login page for future saved workspaces.
- `/workspace?location=bali&deliveryDate=2026-06-12&currency=usd&items=atlas-desk,aeron-chair`
  - Required behavior: load location/date defaults, parse selected items, and keep `items` updated as the user edits the workspace.
- `/checkout?location=bali&deliveryDate=2026-06-12&currency=usd&items=atlas-desk,aeron-chair`
  - Required behavior: parse cart lines, show itemized price detail, and run a mock payment confirmation.

## Product Flow
1. User opens the landing page.
2. User selects Bali or Chiang Mai and a delivery date.
3. User clicks “Choose rental items”.
4. User lands on the workspace builder with matching query params.
5. User adds items from the catalog into the canvas.
6. User drags, scales, removes, and reviews selected items.
7. Summary updates with USD/day pricing.
8. User continues to checkout.
9. User enters delivery details, chooses a mock payment method, and confirms the prototype order.

## UI Requirements
- Landing page must be one viewport only with no intentional scroll.
- Visual direction should echo Dota 2’s cinematic composition: fullscreen media, brighter video-aware overlay, Dota-like serif font stack, compact uppercase navigation, and high-contrast CTA.
- Hero text animates the active destination phrase: “in Bali” or “in Chiang Mai”.
- Header includes How It Works, currency icon menu, and login icon.
- Replace reference “Latest News” content with “Recently Searched” cards containing location, date, and item count.
- Replace reference “Play for Free” with location/date rental controls and a next-step CTA.
- Rental controls should be eye-catching and open, not boxed in a standard card.
- Delivery date picker appears in a popup and must enforce H+1 as the earliest delivery date.
- Overall tone: elegant, premium, travel-work focused, not generic SaaS.
- UI language: English.

## Catalog and Pricing
- Locations: Bali, Indonesia and Chiang Mai, Thailand.
- Currency model: base prices are USD/day, displayed as USD, IDR, or THB using dummy conversion rates.
- Dummy catalog includes desks, chairs, monitors, lighting, audio, storage, and plants.
- Some items may be location-specific to make location filtering visible.
- Checkout adds a mock service fee and delivery fee.

## Workspace Builder
- MVP builder is a 2D room/canvas experience.
- Users can:
  - Add catalog items.
  - Select items.
  - Drag items around the canvas.
  - Scale selected items.
  - Remove selected items.
  - See selected items reflected in summary price.
- Future 3D readiness:
  - Workspace state is isolated in the workspace page/component.
  - Product categories and placement metadata can be extended with 3D model references later.
  - Current query params preserve cart state, not exact 3D placement state.

## Checkout
- Checkout is a mock transaction, not a real payment integration.
- Required sections:
  - Customer name and email.
  - Delivery address.
  - Location and delivery date.
  - Itemized rental price.
  - Service fee, delivery fee, total.
  - Mock payment method selector.
  - Confirmation state after submit.

## Technical Requirements
- Next.js App Router.
- Tailwind CSS v4 with PostCSS.
- Vercel-ready project structure.
- Dummy data only, no backend.
- Local videos are compressed and served from `public/videos`.
- `searchParams` is used in server route pages for initial state.
- Client-side workspace edits update the current URL query string.

## Acceptance Criteria
- Landing can be opened at `/` and stays within one viewport on desktop and mobile.
- `/workspace` can be opened directly with query params and renders matching location/date/item state.
- `/checkout` can be opened directly with query params and renders matching cart details.
- Adding/removing/scaling workspace items updates visible summary and current `items` query.
- Checkout confirm button is disabled when there are no items.
- `npm run lint` and `npm run build` pass.
- Local hero videos load from compressed public files.
