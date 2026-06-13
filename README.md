# ESHINE — Editorial AI-Powered Fashion Platform

> **"Wear Your Story."** ESHINE is a premium, minimalist digital luxury fashion e-commerce storefront. It combines a sophisticated, high-end editorial shopping experience with an advanced AI Style Chatbot, a customizable member style profiler, and integrated payments.

---

## 📖 GitHub Repository Sidebar (About Section)
*Copy and paste this snippet directly into your GitHub repository's **About** sidebar settings:*

```text
An editorial AI-powered luxury fashion storefront built with React, Vite, and Express. Features an interactive style chatbot (Gemini/OpenAI), personalized style profiling, local storage dashboard, and Razorpay sandbox payments.
```

---

## 🎨 Architecture Overview
The platform uses a decoupled frontend-backend architecture designed for seamless user interaction, real-time AI styling advice, and secure sandbox transactions.

```mermaid
graph TD
    A[Client Browser] <-->|HTTP / React Router 7| B(Vite + React Frontend)
    B <-->|Context API / Hooks| C[Try-On & Cart State]
    B <-->|Local Storage| D[User Account & Style Profile]
    B -->|Checkout Initiation| E[Razorpay Payment Modal]
    B <-->|POST /api/stylist-chat| F(Express.js Backend Server)
    F <-->|Catalog Scored Indexing| G[Static Products Database]
    F <-->|OpenAI compatibility API| H[Gemini / OpenAI API]
```

---

## ✨ Key Features & Capabilities

### 1. **Interactive Editorial Landing Page**
- **Luxury Lookbook**: A high-end editorial landing page showcasing fall/winter collections, campaigns, and dynamic model card stacks.
- **Embedded Media**: Seamlessly integrates video and high-resolution Unsplash assets for a polished look.
- **Customer Feedback Marquee**: An auto-scrolling client review section displaying rating stars, testimonials, and purchased product thumbnails.

### 2. **AI Style Chatbot (Virtual Fashion Assistant)**
- **Smart Catalog Matching**: Queries a local inventory of products, matching details like category, style, and fit preferences.
- **Hybrid API Core**: Built-in support for **Google Gemini (default)** and **OpenAI** API providers via compatible clients.
- **Style Profile Context**: Incorporates the user’s active profile data (choices, fit, color palette, and style notes) directly into the AI prompt for tailored outfit recommendations.
- **Safety Fallback**: Automatically fallbacks to a diverse, rule-based recommendation fallback if APIs fail or return inappropriate language.

### 3. **Smart Product Showcases**
- **Dynamic Galleries**: Color-specific image strip switching—selecting a garment color instantly updates the gallery view.
- **Pincode Delivery Checker**: Real-time mock checker logic informing users of local delivery eligibility.
- **Detailed Reviews**: Star ratings, buyer logs, and customer feedback cards.

### 4. **User & Style Profiler Dashboard**
- **Edit Profile**: Direct password and email updates managed via secure local storage utilities.
- **Multi-Address Ledger**: Users can save, edit, and delete up to 3 distinct delivery addresses.
- **AI Stylist Profiler**: Customize preferred fits (Tailored, Relaxed, Oversized, Regular), color moods (Neutrals, Monochrome, Warm, Bold), and write custom style notes for the AI.

### 5. **Integrated Cart & Checkout**
- **Cart Context**: Global state handling for selected garments and try-on list additions.
- **Razorpay Sandbox Integration**: Seamless online payment modal invocation pre-configured with sandbox keys and custom currency styling.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 19, React Router 7 | Core framework, routing, and view layers. |
| **Styling** | Vanilla CSS | Bespoke styling with smooth variables, gradients, and micro-interactions. |
| **Icons** | Lucide React | Modern, clean vector iconography. |
| **Backend** | Express.js, Node.js | Lightweight server handling AI chat routing, and proxying. |
| **APIs** | OpenAI SDK | Multi-LLM provider client (Gemini 2.0 / GPT-5 compatibility). |
| **Integrations** | Razorpay Web Checkout | Sandbox payment processing. |
| **Tooling** | Vite, Concurrently | Fast builds, hot modules, and running frontend/backend concurrently. |

---

## 📁 File Structure

```text
CodSoft_Level3Task1/
├── server/
│   └── index.js             # Express server, AI chatbot matching algorithm & API routing
├── src/
│   ├── assets/              # Static styling assets and SVGs
│   ├── components/
│   │   ├── Footer.jsx       # Global page footer
│   │   ├── Header.jsx       # Navigation bar
│   │   ├── ProductDetails.jsx # Detailed product showcase, galleries & pincode check
│   │   └── StylistChatbot.jsx # AI chatbot UI component, thread & starter suggestions
│   ├── context/
│   │   └── TryOnContext.jsx # Cart & try-on state manager
│   ├── data/
│   │   └── products.js      # Structured clothing catalogue with sizes, colors, and prices
│   ├── pages/
│   │   ├── HomePage.jsx     # Editorial layout landing page
│   │   ├── AccountPage.jsx  # Member dashboard & style profiler
│   │   ├── CartPage.jsx     # Checkout layout
│   │   ├── CollectionsPage.jsx # General clothing collection page
│   │   ├── MenPage.jsx      # Men's catalog filtering
│   │   └── WomenPage.jsx    # Women's catalog filtering
│   ├── utils/
│   │   ├── accountStorage.js # Local storage manager for user dashboard state
│   │   └── useRazorpay.js   # Razorpay modal initializer hook
│   ├── App.jsx              # Main routing and layout controller
│   ├── index.css            # Platform-wide CSS design tokens and layouts
│   └── main.jsx             # React entrypoint
├── .env                     # Environment variables
├── package.json             # Scripts & dependencies
└── vite.config.js           # Vite server settings
```

---

## 🚀 Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A **Google Gemini API Key** (or **OpenAI API Key**) for the chatbot functionality

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd CodSoft_Level3Task1
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory and add the following keys:
```env
# Server Configuration
PORT=8787

# AI Stylist Providers
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.0-flash

# (Optional fallback)
# OPENAI_API_KEY=your_openai_api_key_here
# OPENAI_MODEL=gpt-5

# Frontend Configuration
VITE_API_BASE_URL=http://localhost:8787
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Project
Start both the React client dev server and the Express backend concurrently using:
```bash
npm run dev
```
- Frontend will be accessible at [http://localhost:5173](http://localhost:5173)
- Backend API will listen on [http://localhost:8787](http://localhost:8787)

---

## 🔮 Future Enhancements
- **Virtual Try-On Overlays**: Integrate canvas overlays to preview garments on user-uploaded model avatars.
- **Persistent Order Histories**: Connect a database (e.g. MongoDB/PostgreSQL) to store order logs instead of relying solely on Local Storage.
- **Deep Category Sorting**: Advanced multi-tier tagging filters for catalog pages.
