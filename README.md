# AI Influencer Platform

A modern, stunning web application for creating and monetizing AI influencers.

## Features

- **Stunning UI**: Dark mode with glassmorphism effects and smooth animations.
- **User Authentication**: Secure login and signup flows (simulated).
- **Payment Integration**: One-time payment of ₹1,500 for lifetime access.
- **AI Image Generation**: Create unique influencer portraits based on detailed prompts.
- **Usage Limits**: 20 images per month with automatic reset.
- **Dashboard**: Manage your creations and track your credit usage.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Vanilla CSS (CSS Modules & Global Styles)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: React Context API

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## Mock Backend

This project uses a mock backend (`src/utils/mockBackend.js`) to simulate API calls for authentication, payments, and image generation. Data is persisted in `localStorage`.
