# Agent Invite Test

A modern Next.js application built with TypeScript and Tailwind CSS, featuring a clean and scalable architecture for production-ready web development.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Features

- ⚡️ Next.js 14 with App Router
- 🔒 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 📱 Responsive design
- 🧹 ESLint + Prettier for code quality
- 🏗️ Well-organized project structure
- 🔧 Path aliases configured
- 📦 Production-ready configuration

## Project Structure

```
├── src/
│   ├── app/                 # App Router pages
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   ├── about/           # About page
│   │   └── globals.css      # Global styles
│   ├── components/          # Reusable components
│   │   └── ui/              # UI components
│   ├── lib/                 # Utility functions
│   ├── types/               # TypeScript type definitions
├── public/                  # Static assets
├── .eslintrc.json          # ESLint configuration
├── .prettierrc             # Prettier configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Development

### Code Quality

This project uses ESLint and Prettier to maintain code quality and consistency. The configuration includes:

- TypeScript-specific rules
- Next.js recommended rules
- Prettier integration
- Custom rules for better code practices

### Path Aliases

The project is configured with path aliases for cleaner imports:

- `@/*` - src directory
- `@/components/*` - components directory
- `@/lib/*` - lib directory
- `@/types/*` - types directory

### Styling

Tailwind CSS is configured with:

- Custom color palette
- Responsive design utilities
- Dark mode support
- Custom component styles

## Deployment

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import your project to [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

### Other Platforms

This Next.js app can be deployed to any platform that supports Node.js:

- **Netlify**: Use the `@netlify/plugin-nextjs` plugin
- **Railway**: Direct deployment support
- **AWS**: Use AWS Amplify or deploy to EC2/ECS
- **DigitalOcean**: Use App Platform

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [TypeScript Documentation](https://www.typescriptlang.org/docs) - Learn TypeScript
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Learn Tailwind CSS

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.