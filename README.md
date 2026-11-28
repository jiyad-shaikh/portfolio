# Jiyad Shaikh - Portfolio (MERN frontend)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Where to edit content (no component changes needed)
| What | File |
|---|---|
| Name, intro, roles, resume URL, portrait path | `src/data/site.js` |
| Projects (cards + case-study pages) | `src/data/projects.js` |
| Stats panel (placeholders) | `src/data/stats.js` |
| Skills | `src/data/skills.js` |
| Process steps | `src/data/process.js` |
| Email / GitHub / LinkedIn | `src/data/contact.js` |

Assets go in `public/`: portrait -> `public/images/portrait.jpg`, resume -> `public/resume.pdf`,
screenshots -> `public/images/projects/`.

The contact form posts to `/api/contact` (see `src/services/api.js`); set `VITE_API_URL` once a backend exists.
