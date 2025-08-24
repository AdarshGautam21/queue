# Queue Wallet

A modern, user-friendly cryptocurrency wallet built with React Native and Expo.

## Features

- **Wallet Screen**: View your crypto assets, balance, and recent transactions
- **Swap Screen**: Exchange cryptocurrencies instantly with competitive rates
- **On/Off Ramp**: Buy and sell crypto with fiat currencies
- **Settings**: Customize your wallet experience and manage security

## Tech Stack

- React Native 0.79.5
- Expo SDK 53
- TypeScript
- NativeWind (Tailwind CSS for React Native)
- Expo Router for navigation

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd queue-wallet
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Project Structure

```
app/
├── _layout.tsx          # Main tab navigation layout
├── index.tsx            # Wallet screen (main screen)
├── swap.tsx             # Swap screen
├── ramp.tsx             # On/Off Ramp screen
└── settings.tsx         # Settings screen
```

## Development

- The app uses Expo Router for file-based routing
- NativeWind provides utility-first CSS classes
- FontAwesome5 icons are used throughout the UI
- LinearGradient components create beautiful visual effects

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
