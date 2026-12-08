# Ezekiel’s portfolio

The homepage, published project pages, and private dashboard use Next.js App Router, TypeScript, and Tailwind CSS. The gallery and public project pages read published snapshots from Supabase.

## Run the preview

Run `npm ci`, then `npm run dev`. Open the URL printed by Next.js. The dashboard is at `/admin/` and the CampusNest case study is at `/projects/campusnest/`. With no Supabase configuration, the public preview shows the three bundled projects and the dashboard displays a setup message.

The dashboard requires a Next.js server. Use `npm run build` and `npm start` for a production-mode preview. Vercel serves the app at the root of `godwin-portfolio-six-gilt.vercel.app`. The root `index.html` forwards visitors from the original GitHub Pages address to Vercel. Set `PORTFOLIO_BASE_PATH=/godwin-portfolio` only when the Next.js app is served under that subpath, such as the local compatibility preview.

## Connect Supabase

1. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from your Supabase project. Use the publishable client key. Keep privileged keys out of the app.
2. Apply the SQL files in `supabase/migrations/` in filename order through the Supabase CLI or SQL Editor. They create the database and Storage policies, publish the three existing projects in their gallery order, and add the Cyber’s Studio Reel link.
3. Add the owner's email/password account in **Authentication → Users** as needed. Disable public sign-ups if the Supabase project is dedicated to the portfolio. Use the account's Auth user UUID in the SQL Editor to designate it as the owner.

   ```sql
   insert into portfolio_private.owner (singleton, user_id)
   values (true, '<owner Auth user UUID>')
   on conflict (singleton) do update set user_id = excluded.user_id;
   ```

4. Restart Next.js and sign in at `/admin/`. Saving or previewing keeps the current published snapshot live. Publishing updates the public page and any featured card. Unpublishing removes both and keeps the editable draft.

Supabase Storage uses one private bucket. Each upload has an immutable path, and public access requires a published snapshot to reference it. The dashboard serves draft images and previews through authenticated routes.

## Project assets

- The portrait was carried over from the original portfolio. The CampusNest images are captures of the [public site](https://campus-nest-alpha-two.vercel.app/).
- SQL Injection Training Lab still needs a redacted screenshot. Cyber’s Studio Advert still needs a frame from the finished video.
