<div align="center">

# Osumare Real Estate Marketing

### A responsive digital marketing landing page for real estate brands.

Real Estate Strategy · Digital Services · Conversion Insights · Client Stories · Contact

<br />

<a href="#-technology-stack">
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind&perline=4" alt="React, TypeScript, Vite, and Tailwind CSS" />
</a>

<br />

[**Overview**](#-overview) ·
[**Sections**](#-page-sections) ·
[**Technology Stack**](#-technology-stack) ·
[**Getting Started**](#-getting-started) ·
[**Scripts**](#-available-scripts) ·
[**Project Structure**](#-project-structure)

</div>

<br />

---

## 🌐 Overview

This project is a responsive, single-page marketing website for **Osumare**, focused on digital services for real estate businesses. It presents the agency's expertise, service offerings, conversion strategies, client testimonial, frequently asked questions, contact form, and company details in one continuous page.

The interface is built with React and TypeScript using Vite. It follows the supplied visual references and uses the images and icons already included in `src/assests`.

## ✨ Page Sections

- **Hero** — Osumare branding, real estate marketing headline, and primary call to action
- **Real estate expertise** — Agency positioning and supporting illustration
- **Service offerings** — Eight service cards for SEO, paid media, social, content, web design, analytics, full-funnel solutions, and video
- **Digital landscape insights** — Real estate marketing insights and strategy cards
- **Property inquiry conversion** — Conversion approach and supporting illustration
- **Conversion strategies** — Calls to action, landing pages, social proof, and mobile experience
- **Expertise in action** — Four case-study style highlights using the supplied illustrations
- **Peace of mind and partner story** — Closing call to action and testimonial introduction
- **Client testimonial** — Video preview and client quote
- **FAQ** — Expandable questions and answers
- **Contact and footer** — Contact form, address, navigation, and social icons

The FAQ accordion can be expanded and collapsed. The contact form validates required fields in the browser and displays a confirmation message locally; it is not connected to a backend or email service.

## 🧰 Technology Stack

| Area | Technology | Use |
| --- | --- | --- |
| UI | React 19 | Component-based page rendering |
| Language | TypeScript | Typed application code |
| Development and build | Vite | Local development server and production bundling |
| Styling | Tailwind CSS 4 and custom CSS | Tailwind integration plus page-specific layout and responsive styling |
| Typography | Inter, Montserrat, Open Sans | Loaded from Google Fonts in `index.html` |

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Git, if you are cloning this repository

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local URL in the terminal (typically `http://localhost:5173`). Open it in your browser to view the page. The server supports hot reload while you edit the source.

### Create and preview a production build

```bash
npm run build
npm run preview
```

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run the TypeScript project build, then create the production bundle in `dist/` |
| `npm run preview` | Serve the production bundle locally for review |
| `npm run lint` | Run ESLint across the project |

## 🗂️ Project Structure

```text
.
├── public/                 # Public static files and icons
├── src/
│   ├── assests/            # Supplied illustrations, logo, and icon images
│   ├── App.tsx             # Landing page sections and interactive state
│   ├── App.css             # Page layout, component styles, and responsive rules
│   ├── index.css           # Global styles and Tailwind CSS import
│   └── main.tsx            # React application entry point
├── index.html              # HTML shell, metadata, and font links
├── package.json            # Dependencies and npm scripts
├── tsconfig*.json          # TypeScript configuration
└── vite.config.ts           # Vite, React, and Tailwind plugins
```

> The directory is named `assests` in the project. Keep that spelling when referencing the existing images from source code.

## 🎨 Design and Assets

The page uses the supplied visual assets in `src/assests` for its logo, illustrations, section icons, testimonial, and footer. Tailwind CSS is enabled through the Vite plugin and `src/index.css`; detailed section layouts are maintained in `src/App.css`.

---

<div align="center">

**Osumare · Digital expertise for real estate**

</div>
