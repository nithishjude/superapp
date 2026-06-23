# ✦ The Super App

A gorgeous, dark-mode first, glass-morphic SPA built using **React**, **Vite**, **Zustand**, and **Tailwind CSS**. It incorporates custom responsive components, state persistence, routes protection, real-time widgets (weather, news, countdown timer, debounced notepad), and an interactive movie directory.

---

## 🚀 Features

- **Split Registration Page**: Sleek split screen. Left side features slow-animating abstract gradient background and floating glass orbs. Right side displays a responsive glass-morphism registration form with real-time inline input validation and status indicators.
- **Dynamic Category Selector**: Interactive grid of 8 options allowing users to select 3+ interests. Active options show bright glowing borders and badges. Guarded navigation ensures selection completion before proceed.
- **Custom Dashboard Panel**: Multi-column CSS Grid responsive dashboard:
  - **User Profile**: Card showing details, initials-based avatar, and interest pills.
  - **Live Weather Widget**: Automatically requests location coordinates or falls back to Mumbai. Fetches current weather and metrics from OpenWeatherMap.
  - **Rotating Headline News**: Auto-cycles top headlines from India every 2 seconds with indicator dots and manual toggle triggers.
  - **Precise Timer Widget**: Features spinners for visual configuration, a circular SVG countdown progress bar, pause/resume mechanisms, and an audial alert (synthesized oscillator) when finished.
  - **Productive Notes Notepad**: Multi-line notepad with a 300ms debounced auto-save that synchronizes with local storage through Zustand store hooks. Includes a character counter and prompt confirmation clear trigger.
- **Interactive Entertainment Center**:
  - Horizontal sub-navigation headers built dynamically from chosen categories.
  - Full-responsive 4-column cards grid displaying OMDB movie listings.
  - Custom modals featuring complete details, rating indicators, running metrics, director and plot descriptions, with focus traps and keyboard dismissal listeners.

---

## 🛠️ Tech Stack

| Technology | Role |
| --- | --- |
| **Vite** | Build Tool & Local Server |
| **React 18** | UI Library |
| **React Router DOM v6** | Client-Side SPA Routing & Route Guards |
| **Zustand** | Global Client-Side State Management |
| **Tailwind CSS v4** | Aesthetic Utility Framework & Custom CSS Theme |
| **Axios** | Promised-Based HTTP Requests |
| **Web Audio API** | Dynamic Tone Synthesis (Beep notification) |

---

## ⚙️ Project Setup & Installation

### 1. Clone the project and navigate to the directory
```bash
cd super-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
Create a `.env` file at the root level of `super-app/` and paste the following parameters:
```env
VITE_WEATHER_API_KEY=your_openweathermap_key
VITE_NEWS_API_KEY=your_newsapi_key
VITE_OMDB_API_KEY=your_omdb_key
```

### 4. Running locally
```bash
npm run dev
```

---

## 🔑 Acquiring API Keys

- **OpenWeatherMap API Key**:
  1. Visit [OpenWeatherMap API Portal](https://openweathermap.org/api) and register an account.
  2. Generate a key under the "API keys" tab in your profile dashboard.
  3. Note: Keys may take 10-60 minutes to activate.

- **NewsAPI Key**:
  1. Go to [NewsAPI.org](https://newsapi.org/) and select "Get API Key".
  2. Complete registration to obtain your API key immediately.

- **OMDb API Key**:
  1. Navigate to the [OMDb API Key Request Page](http://www.omdbapi.com/apikey.aspx).
  2. Select the Free tier (1,000 requests/day limit).
  3. Enter your email and click submit; follow the verification link sent to your inbox to activate the key.

---

## 🌐 Production Deployment

This project is pre-configured for instant deployment on [Vercel](https://vercel.com).

### Deployment Steps:
1. Push your repository to GitHub.
2. Sign in to your Vercel Dashboard, select **Add New Project**, and import the repository.
3. In the project settings configuration panel, expand **Environment Variables** and insert the keys:
   - `VITE_WEATHER_API_KEY`
   - `VITE_NEWS_API_KEY`
   - `VITE_OMDB_API_KEY`
4. Click **Deploy**. Vercel will build the React SPA and serve the assets dynamically.

The directory is pre-configured with a `vercel.json` rewrite file to ensure page reloads on sub-routes (`/dashboard`, `/movies`, `/categories`) resolve correctly:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
