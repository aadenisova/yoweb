# Personal Website

A minimalistic personal website for Alexandra Denisova built with Next.js and static export.

## Features

- 🌐 Bilingual support (English/Russian)
- 📱 Responsive design
- 🎨 Minimalistic aesthetic with white background and black text
- 📝 Markdown-based content management
- 📧 Contact form
- 📚 Poetry section
- 🚀 Static site generation for GitHub Pages

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- Static Export
- Gray Matter (Markdown processing)

## Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
```

The static files will be generated in the `out` directory.

## Deployment

This site is configured for GitHub Pages deployment. The GitHub Actions workflow will automatically build and deploy the site when you push to the main branch.

## Content Management

Content is managed through markdown files in the `content/` directory:

- `Bio_en.md` / `Bio_ru.md` - Biography and work experience
- `Description_en.md` / `Description_ru.md` - Main description
- `contacts_en.md` / `contacts_ru.md` - Contact information
- `poetry/` - Poetry content

## License

All rights reserved.
