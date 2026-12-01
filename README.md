# Natalia Lebedeva — Portfolio

A static, responsive portfolio highlighting Natalia's software engineering work and community leadership across Kazakhstan and Kyrgyzstan. Built with TypeScript, Webpack, and SCSS, and deployed to GitHub Pages.

## Run locally

```sh
npm install
npm start
```

## Validate and build

```sh
npm test
npm run lint
npm run build
```

The production build is written to `dist/`. The page content is composed from TypeScript components in `src/components/`; meetup album entries and their `photos` arrays are defined in `src/components/meetups.ts`. Empty photo lists render an accessible placeholder until event photos are available.

## Portfolio sections

- About and engineering impact
- Community impact metrics and roles
- Selected projects
- Speaking and events
- RS Almaty meetups and photo gallery
- Community timeline
- Contact details

SEO metadata, Person structured data, `robots.txt`, and `sitemap.xml` are included for the GitHub Pages site.
