# Dr. Emebet Special Dental Clinic website

Next.js (static export), TypeScript and Tailwind CSS.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in out/

## Where things are
- `lib/site.ts`: phone, address, hours, map links, menu
- `app/*/page.tsx`: one folder per page; `app/am/` holds the Amharic addresses
- `lib/am.ts`: Amharic text
- `public/images/`: logo and photos

## Before launch
- [ ] Clinic reviews all English wording (shortened from their document) and X-ray captions
- [ ] Set the real web address (`url` in `lib/site.ts`) so sharing previews and the sitemap work
- [ ] Confirm phone, address and hours (taken from the Google listing)
- [ ] Check the map shows the correct place
- [ ] Add real links or forms for coverage, partnership and community registration
- [ ] Native speaker and clinic review of the Amharic text (lib/am.ts)
- [ ] Permission for team photo and X-rays
- [ ] Replace small reception and treatment room photos with originals
- [ ] Remove or replace product images with company logos
- [ ] Add a laser center photo
