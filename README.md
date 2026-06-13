# Porto Landing — Modern Portfolio & Project Showcase

A high-performance, visually stunning developer portfolio and project showcase template built with **Next.js 16 (App Router)**, **React 19**, and **Tailwind CSS 4**.

![Architecture](https://img.shields.io/badge/Architecture-Config--Driven-blue)
![Framework](https://img.shields.io/badge/Next.js-16.2.9-black)
![Style](https://img.shields.io/badge/Tailwind-4.0-38bdf8)
![Type Safety](https://img.shields.io/badge/TypeScript-Strict-blue)

## ✨ Features

- **🚀 Next.js 16 & React 19**: Leverages the latest features including the App Router, Server Components, and optimized hydration.
- **🛠️ Fully Configuration-Driven**: Manage your entire portfolio—hero text, about description, tech stack, stats, and projects—from a single `config/` directory without touching component logic.
- **📂 Dynamic Project Routing**: Automatically generates dedicated detail pages for an arbitrary number of projects using Next.js dynamic segments (`/projects/[slug]`).
- **🎨 Tailwind CSS 4**: Utilizes the newest iteration of Tailwind for a modern, high-performance styling engine with custom "Glassmorphism" and "Ambient Glow" utility classes.
- **🌗 Intelligent Dark Mode**: Seamless theme switching with hydration-safe persistence using `next-themes`.
- **📊 Live VPS Status**: Integrated domain component that monitors infrastructure health (simulated/pluggable API).
- **📱 Responsive & Polished**: Meticulously crafted for all screen sizes with smooth animations and high-fidelity aesthetics.

---

## 🏗️ Getting Started

### Prerequisites
- Node.js 20.x or later
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/porto-landing.git
   cd porto-landing
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the result.

---

## ⚙️ Configuration

The project is designed to be easily customizable via the `config/` folder.

### 1. Site Metadata (`config/site.ts`)
Update your personal information, social links, and layout settings:
```typescript
export const siteConfig = {
  name: "Your Name",
  role: "Your Role",
  aboutMe: "A short bio about yourself...",
  logo: { initial: "Y", text: "YourBrand" },
  socialLinks: [...],
  navLinks: [...]
};
```

### 2. Project Data (`config/projects.ts`)
Add or remove projects from the `projects` array. Each entry automatically generates a dynamic route:
```typescript
export const projects = [
  {
    slug: "my-awesome-app",
    title: "Awesome App",
    description: "Brief summary...",
    content: ["Paragraph 1", "Paragraph 2"],
    techStack: ["React", "Next.js"],
    links: { github: "...", live: "..." }
  }
];
```

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Material Symbols](https://fonts.google.com/icons)
- **State/Themes**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Deployment**: Optimized for [Vercel](https://vercel.com/)

---

## 📜 Project Structure

```text
├── app/                  # App Router routes & layouts
│   ├── projects/[slug]/  # Dynamic project detail pages
│   └── api/              # API routes (VPS Status)
├── components/           # Atomic & Domain components
│   ├── layout/           # Navbar, Footer
│   ├── ui/               # Reusable UI elements (ProjectCard)
│   └── domain/           # Feature-specific components (VpsTracker)
├── config/               # Centralized data store (Content & Projects)
├── docs/                 # Project plans and design documents
└── public/               # Static assets
```

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
