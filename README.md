# El Pueblo Bakery website

Bilingual (English/Spanish) site for El Pueblo Bakery, Reno NV, and its food truck, Super Tortas El Pueblo.
Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run it on your computer

Needs Node.js 22 or newer.

    npm install
    npm run dev        # http://localhost:3000

Check a production build with `npm run build` then `npm start`.

## Put it on Vercel

1. Vercel > Add New > Project > import the `elpueblo` repo. Keep the default settings and deploy.
2. When the domain is connected, set `NEXT_PUBLIC_SITE_URL` (Settings > Environment Variables) and redeploy.

## Where to edit

| What | File |
| --- | --- |
| Address, phone, social links, developer credit | `data/site.ts` |
| Hours and holiday hours (drives "Open now") | `data/hours.ts` |
| Products, prices, availability | `data/menu.ts` |
| Seasonal banner and its dates | `data/promotions.ts` |
| Food truck menu, phone, DoorDash link | `data/truck.ts` |
| Google review excerpts | `data/reviews.ts` |
| Gallery | `data/gallery.ts` |
| All other text | `messages/en.ts`, `messages/es.ts` |
| Photos and videos | `public/images`, `public/video` |

The seasonal banner and "In season" labels update by themselves within 30 minutes.

## Turn on the cake inquiry form

Until this is done, the form collects the customer's details, clearly says nothing was sent, and asks them to call.

1. Create a [Resend](https://resend.com) account and verify the bakery's domain.
2. In Vercel add `RESEND_API_KEY`, `INQUIRY_TO_EMAIL` and `INQUIRY_FROM_EMAIL` (see `.env.example`).
3. Redeploy, send a test inquiry with a photo, and confirm it arrives.

The server validates every field and photo, uses a hidden trap field and timing check against bots, and limits each
visitor to 5 inquiries per 10 minutes. That limit is kept in memory per server instance, so add a Vercel Firewall
rate-limit rule for `/api/inquiry` if spam becomes a problem.

## Confirm with the owner before launch

- [ ] Hours: profiles say 6:00 AM–10:00 PM; captions on their own posts say 5:30 AM–10:30 PM
- [ ] Address: "600 N Wells Ave" (Instagram) or "600 C N Wells Ave" (Facebook and their box labels)
- [ ] Product list, descriptions and prices. Polvorones, bolillo and tres leches still need photos
- [ ] Rosca de Reyes: available now, and in plain, pineapple, coconut and nut
- [ ] Food truck: ownership, menu, hours, phone (775) 409-2317, catering, photos to replace the illustration
- [ ] Cake occasions offered and ordering rules
- [ ] Permission for photos, videos, review excerpts and the redesigned logo
- [ ] The tequila cake photo shows another company's brand. Keep or remove
- [ ] Business email for inquiries, domain name, holiday hours
- [ ] Privacy policy wording and the Nexora Digital credit

Captions were removed from two videos and the torta photo. Replace them with the originals if the owner has them.

## Later

Online ordering, payments, deposits, gift cards and an admin dashboard are not enabled. `data/menu.ts` is the single
source for products, so it can be swapped for a database or ordering service without redesigning pages.
