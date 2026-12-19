# Ephrem Ftye — Data Science Portfolio

Personal portfolio website showcasing my projects, skills, experience, and education in Data Science, Machine Learning, Deep Learning, and Data Analytics.

Live Demo: https://ephrem-portfolio-nine.vercel.app

------------------------------------------------------------------------

Features

- Hero & Branding: Responsive dark tech-education layout featuring a profile portrait, introduction, and quick navigation.
- Portfolio Sections: Home, About, Skills, Projects, Experience, Education, and Contact.
- CV Download: Direct download for Ephrem_Ftye_CV.pdf from the navigation bar.
- Working Contact Form: Powered by Formspree (VITE_FORMSPREE_ENDPOINT) for direct message delivery without a custom backend.
- SEO & Search Indexing: Configured with robots.txt, sitemap.xml, and Google Search Console HTML meta-tag verification.

------------------------------------------------------------------------

Tech Stack

- Frontend: React, Vite
- Styling: Modern responsive CSS (dark theme)
- Forms: Formspree
- Hosting & CI/CD: Vercel (auto-deploys from main)
- Version Control: Git & GitHub

------------------------------------------------------------------------

Project Structure

ephrem-portfolio/
├── public/
│   ├── Ephrem_Ftye_CV.pdf
│   ├── favicon.png
│   ├── profile.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   └── ... (React components and styles)
├── index.html
├── package.json
└── vite.config.js

Note: public/profile.jpg is committed as a standard binary file (not Git LFS) so Vercel serves the image directly.

------------------------------------------------------------------------

Local Development

1. Clone the repository:
   git clone https://github.com/ephrem123-star/ephrem-portfolio.git
   cd ephrem-portfolio

2. Install dependencies:
   npm install

3. Configure environment variables:
   Create a .env file in the project root with:
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xdezljqe

4. Start the development server:
   npm run dev

5. Build for production:
   npm run build

------------------------------------------------------------------------

Deployment (Vercel)

This project is deployed on Vercel from the main branch.

- Add VITE_FORMSPREE_ENDPOINT in Vercel -> Project Settings -> Environment Variables (configured as a Config variable).
- Every push to main triggers an automatic production build and deployment.

------------------------------------------------------------------------

SEO & Indexing

- public/robots.txt: Allows all crawlers and links to the sitemap.
- public/sitemap.xml: Points to https://ephrem-portfolio-nine.vercel.app/.
- Google Search Console: Verified via HTML meta tag in index.html; site is indexed and served over HTTPS.

------------------------------------------------------------------------

Contact

- Name: Ephrem Ftye
- Location: Dessie, Ethiopia
- Portfolio: https://ephrem-portfolio-nine.vercel.app
- GitHub: https://github.com/ephrem123-star