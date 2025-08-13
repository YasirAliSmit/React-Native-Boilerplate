⚡ React Native Boilerplate Setup Guide

A modern, ready-to-use React Native boilerplate featuring TypeScript path aliases, Zod validation, React Query, i18n translation support, SVG rendering, and clean project structure — so you can skip the repetitive setup and jump straight into building your app 🚀.

This boilerplate is designed for speed, scalability, and developer happiness.

📂 1. Copy the Boilerplate App Folder

Copy the app folder from the boilerplate and paste it into your latest React Native project.

⚙️ 2. Update tsconfig.json

Replace the contents of your tsconfig.json file with:

{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["**/*.ts", "**/*.tsx"]
}

📦 3. Install Dependencies

Run the following commands to install the required packages:


yarn add zod @tanstack/react-query react-i18next i18next react-native-confirmation-code-field react-native-date-picker react-native-svg react-native-svg-transformer


🖼 4. Configure Metro for SVG Support

Replace the contents of your metro.config.js file with:

// Learn more: https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
module.exports = (() => {
  const config = getDefaultConfig(__dirname);
  const { transformer, resolver } = config;

  config.transformer = {
    ...transformer,
    babelTransformerPath: require.resolve('react-native-svg-transformer/expo'),
  };

  config.resolver = {
    ...resolver,
    assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),
    sourceExts: [...resolver.sourceExts, 'svg'],
  };

  return config;
})();

🗂 5. Recommended Folder Structure
project-root/
│
├── app/                   # Main app entry
├── src/                   # Application source code
│   ├── assets/            # Images, icons, fonts, etc.
│   ├── components/        # Reusable UI components
│   ├── hooks/             # Custom React hooks
│   ├── locales/           # Translation files for i18n
│   ├── navigation/        # App navigation setup
│   ├── screens/           # App screens
│   ├── services/          # API calls, data fetching
│   ├── store/             # State management
│   ├── types/             # TypeScript type definitions
│   └── utils/             # Helper functions
│
├── tsconfig.json          # TypeScript configuration
├── metro.config.js        # Metro bundler configuration
├── package.json           # Dependencies & scripts
└── yarn.lock              # Yarn lock file

🚀 You’re Ready!

✅ Run your app and start building with the boilerplate.
💡 This setup includes TypeScript path aliases, React Query, Zod validation, i18n support, and SVG rendering out of the box.