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
| Colours and font sizes | `src/app/globals.css` |
| Project screenshots | `public/work/` |
| Résumé | `public/Jagruti-Bawiskar-Resume.pdf` |

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. On vercel.com, sign in with GitHub, choose Add New > Project, and import the repository.
3. Keep the default settings and press Deploy.
4. For a custom domain, add it under Settings > Domains and copy the DNS records to your domain provider. Then add `NEXT_PUBLIC_SITE_URL=https://your-domain.com` under Settings > Environment Variables and redeploy.

## After launch

1. Add the site to Google Search Console and submit `/sitemap.xml`.
2. Do the same in Bing Webmaster Tools.
3. Add the link to LinkedIn, the GitHub profile and the résumé.
