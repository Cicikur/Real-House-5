# House 5 Nightclub: website

Website for **House 5**, a nightclub in Tivat, Montenegro. On the site, guests can see the weekly event lineup, reserve a table and book the club for a private event. They can also learn about the VIP and Keyholder programs. The club's staff manage events in **Sanity CMS**, so changing the lineup doesn't need a developer or a redeploy.

The site was live at `house5.club`. This repository contains its full source.

**Stack:** Next.js 15 (App Router) · React 19 · Tailwind CSS 4 · Sanity CMS · EmailJS · Leaflet · Framer Motion

## Screenshots

![Home page](docs/screenshots/home.png)

![Event lineup loaded from Sanity CMS](docs/screenshots/events.png)

<img src="docs/screenshots/mobile.png" alt="Mobile view" width="300">

## Features

- **Event lineup from the CMS.** Events (date, name, DJ, images, display order) are fetched from Sanity with a GROQ query. Staff can add, reorder or replace nights from the CMS.
- **Table reservations.** Each event opens a booking form (name, email, phone, number of guests, message). The request is emailed to the club through EmailJS, and the guest sees a success or error message.
- **VIP and Keyholder pages.** `/vip` presents VIP packages and has an enquiry form. `/keyholder` describes the membership program: drink discounts and personalised bracelets for guests.
- **Private events.** `/private-event` and an enquiry form for booking the club for private parties.
- **Gallery** with a carousel, a "Stories & Shots" section (tag the club on Instagram, get free shots) and a FAQ covering working hours, dress code and entry rules.
- **Interactive map** of the club location, built with Leaflet / React Leaflet.
- **Responsive layout** with a mobile burger menu and Framer Motion animations.
- **SEO.** Page metadata, Open Graph and Twitter cards, canonical URL, `sitemap.xml` and `robots.txt`.

## Project structure

```
src/
  app/
    page.js               # Home: hero, about, events, VIP, stories, private events, gallery
    vip/                  # VIP packages page
    keyholder/            # Keyholder membership page
    private-event/        # Private events page
    api/send-email/       # API route for sending form emails
    layout.js             # Fonts, metadata, Open Graph
  components/
    events/               # Event list + table reservation modal
    vip/, vipmain/        # VIP section and page, enquiry modal
    keyholdermain/        # Keyholder page content
    private events/       # Private events section + modal
    Gallery/              # Gallery and carousel
    Footer/               # Footer, FAQ, map
    navbar/               # Navigation, burger menu, social links
    ui/sanity.js          # Sanity client
public/                   # Images, sitemap.xml, robots.txt
```

## Running locally

```bash
npm install
```

Create `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

Then start the app:

```bash
npm run dev      # http://localhost:3000
npm run build
npm start        # production server on port 3001
```

## Deployment

The production build runs on a Linux server, managed with PM2 on port 3001 behind Nginx as a reverse proxy, with SSL.
