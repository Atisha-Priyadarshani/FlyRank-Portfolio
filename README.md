# Atisha's Frontend AI Engineering Portfolio 🚀

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

Welcome to the central hub of my FlyRank AI Internship journey! This is a modern, highly-interactive portfolio built specifically to showcase my skills in **Frontend Development**, **Generative UI**, and **AI Engineering**.

## 🌟 What It Does
This is not a static template. This is a living digital resume that features:
- **Dipsha (Personal AI Recruiter Assistant):** A floating action button that opens an embedded chat. Dipsha is powered directly by the Gemini 3.6 Flash API and is heavily prompt-engineered to sell my skills to recruiters.
- **Generative UI Micro-Interactions:** When Dipsha mentions my projects, she doesn't just spit out text—she renders fully interactive, glassmorphic UI cards injected directly into the chat stream!
- **Motion & Fluidity:** Every scroll, hover, and click is wrapped in `framer-motion` for a premium, heavy-weight feel.

## 📸 Screenshots
*(Add screenshots of your portfolio and the AI chat modal here!)*

## 🚀 Run Instructions

To run this project locally, you will need Node.js and a Gemini API Key.

1. **Clone the repo:**
   ```bash
   git clone https://github.com/Atisha-Priyadarshani/FlyRank-Portfolio.git
   cd FlyRank-Portfolio/portfolio-react
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up Environment Variables:**
   Create a `.env.local` file in the root directory and add your API key (see the table below).
4. **Start the Dev Server:**
   ```bash
   npm run dev
   ```

## 🔐 Environment Variables

| Variable | Description | Requirement |
| :--- | :--- | :--- |
| `VITE_GEMINI_API_KEY` | Your Google Gemini API Key required to power the Personal AI Agent. | **Required** |

## 🏗️ Architecture & Decisions

- **Framework:** **React + Vite**. I chose Vite over Next.js or CRA because this is primarily a Single Page Application (SPA) where client-side interactivity (animations, 3D WebGL, AI streaming) is the priority. Vite provides a lightning-fast HMR experience.
- **Styling:** **Tailwind CSS**. Custom, ad-hoc CSS is slow to write and hard to scale. Tailwind allowed me to rapidly prototype glassmorphism (`backdrop-blur`) and specific aesthetic tokens without cluttering the component tree.
- **Animations:** **Framer Motion**. Standard CSS transitions are too rigid for modern "bouncy" layouts. Framer Motion was used for scroll-reveal effects and the modal pop-ins.
- **API Security:** The Gemini API is called directly from the client. To prevent strangers from draining API credits, I implemented strict **Input Caps** (`maxLength={150}`) and **Session Storage Rate Limiting** (max 5 queries per browser session).

## 🤖 How AI Tools Built This

This portfolio is a product of intense Pair-Programming with Advanced Agentic AI. 
Rather than writing boilerplate, I acted as the **Product Manager and Architect**, directing the AI to:
- Scaffold the Vite application and install dependencies.
- Iterate on the Generative UI design system until the "Glassmorphism" aesthetic was perfect.
- Write complex streaming logic for the Gemini API, ensuring the typewriter effect rendered perfectly.
- Write raw GLSL fragment shaders (in my separate Signature Hero project) to create interactive WebGL backgrounds.

By treating the AI as a junior developer, I was able to ship a highly complex, production-ready application in a fraction of the time it would take to hand-code every `<div>`.
