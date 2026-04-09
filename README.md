# ARICT IT Society Website

React + Vite implementation based on the design files in [stitch_cyber_minimalist_prd](stitch_cyber_minimalist_prd).

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages deploy

1. Push this project to a GitHub repository.
2. In repository settings, enable Pages with `GitHub Actions` source.
3. The workflow at [.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds and publishes automatically on pushes to `main`.
4. `vite.config.js` auto-sets the production base path using the repo name from `GITHUB_REPOSITORY`.

## Pages included

- Home
- Achievement
- Events
- About Us
- For You
- Contact

## Design source

- [stitch_cyber_minimalist_prd/home.png](stitch_cyber_minimalist_prd/home.png)
- [stitch_cyber_minimalist_prd/achievement.png](stitch_cyber_minimalist_prd/achievement.png)
- [stitch_cyber_minimalist_prd/events.png](stitch_cyber_minimalist_prd/events.png)
- [stitch_cyber_minimalist_prd/about_us.png](stitch_cyber_minimalist_prd/about_us.png)
- [stitch_cyber_minimalist_prd/for_you.png](stitch_cyber_minimalist_prd/for_you.png)
- [stitch_cyber_minimalist_prd/contact.png](stitch_cyber_minimalist_prd/contact.png)
