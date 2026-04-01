# BodyCheck - Health Tracking Application

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

A comprehensive health tracking application built with React, TypeScript, and Vite. Features BMI calculation, body composition analysis, calorie tracking, and trend visualization.

## Features

- **BMI Calculator**: Calculate and track your Body Mass Index
- **Body Composition Analysis**: Detailed body composition insights
- **Calorie Calculator**: Estimate daily calorie needs
- **Ideal Weight Range**: Personalized weight recommendations
- **Trend Visualization**: Track your progress over time
- **Dark/Light Mode**: System-aware theme switching
- **Premium Features**: Advanced analytics and tools
- **Supabase Integration**: Cloud sync with fallback to localStorage

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React Icons
- Supabase (Database & Authentication)
- html-to-image (For sharing functionality)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
4. Add your API keys to `.env.local`

## Supabase Integration

This app supports cloud sync with Supabase. See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for detailed setup instructions.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── services/      # API services (Gemini, Supabase)
├── utils/         # Utility functions
├── types.ts       # Type definitions
└── App.tsx        # Main application component
```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

MIT
