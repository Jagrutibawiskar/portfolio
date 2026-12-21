# Jagruti Bawiskar portfolio

Next.js, TypeScript, Tailwind CSS and Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production check
```

## Where to edit

| What | File |
| --- | --- |
| Contact details, jobs, skills, credentials, FAQ | `src/lib/site.ts` |
| Projects and case studies | `src/lib/projects.ts` |
| Service details and their questions | `src/lib/services.ts` |
| Share preview images | `public/og/` |
| Colours and font sizes | `src/app/globals.css` |
| Project screenshots | `public/work/` |
| Résumé | `public/Jagruti-Bawiskar-Resume.pdf` |

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. On vercel.com, sign in with GitHub, choose Add New > Project, and import the repository.
3. Keep the default settings and press Deploy.
4. For a custom domain, add it under Settings > Domains and copy the DNS records to your domain provider. Then add `NEXT_PUBLIC_SITE_URL=https://your-domain.com` under Settings > Environment Variables and redeploy.

## After launch

1. In Google Search Console choose Add property > URL prefix, enter the live address, and pick HTML tag. Copy only the `content` value.
2. In Vercel, add it as `GOOGLE_SITE_VERIFICATION` under Settings > Environment Variables, then redeploy.
3. Press Verify in Search Console, submit `sitemap.xml`, and request indexing for the home page.
4. Do the same in Bing Webmaster Tools with `BING_SITE_VERIFICATION`.
5. Add the link to LinkedIn, the GitHub profile, the résumé and AstroVeda's footer.
