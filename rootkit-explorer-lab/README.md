# Rootkit Hunter Lab - Educational Web Application

## Project Overview

This is an interactive educational web application designed to help students understand the "Rootkit Hunter" experiment (EX.NO:12 – Defeating Malware). The application provides a comprehensive learning experience with animated tutorials, virtual lab simulations, and interactive quizzes.

## Features

- **Interactive Learning Module**: Step-by-step animated explanations of rootkits and detection tools
- **Virtual Lab Simulation**: Realistic terminal simulations of rkhunter and GMER scanning processes  
- **Knowledge Quiz**: 5 multiple-choice questions to test understanding
- **Progress Tracking**: Achievement system and learning objective tracking
- **Responsive Design**: Optimized for all device sizes with beautiful animations

**URL**: https://lovable.dev/projects/c1c4191c-960a-4e0b-a7b3-976dc283061b

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/c1c4191c-960a-4e0b-a7b3-976dc283061b) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

### Deploy with Lovable (Recommended)
Simply open [Lovable](https://lovable.dev/projects/c1c4191c-960a-4e0b-a7b3-976dc283061b) and click on Share -> Publish.

### Deploy to Netlify Manually
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. The `netlify.toml` file is already configured for proper routing

### Deploy to Other Platforms
The built application in the `dist` folder can be deployed to any static hosting service like Vercel, GitHub Pages, or AWS S3.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
