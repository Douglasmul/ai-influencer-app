# AI Influencer Mobile App

A React Native mobile application built with Expo for managing AI-powered virtual influencers. This app provides a clean, intuitive interface for creating, managing, and interacting with virtual influencer personas.

## 🚀 Features

### Core Functionality

- **Profile Management**: Browse and manage AI influencer profiles
- **Navigation**: Smooth navigation between screens using React Navigation
- **Responsive Design**: Optimized for both iOS and Android platforms
- **Sample Data**: Pre-loaded demo influencers for testing

### Technical Features

- **React Navigation Stack**: Professional navigation pattern
- **SafeAreaView**: Proper handling of device notches and status bars
- **Reusable Components**: Modular component architecture
- **Asset Management**: Organized asset structure with placeholders
- **Testing**: Jest testing setup with component tests
- **Code Quality**: ESLint and Prettier configuration

## 📁 Project Architecture

```
mobile/
├── screens/                 # Screen components
│   ├── HomeScreen.js       # Main profile listing screen
│   └── DetailsScreen.js    # Individual profile details
├── components/             # Reusable components
│   └── ProfileCard.js      # Profile card component
├── navigation/             # Navigation configuration
│   └── AppNavigator.js     # Stack navigator setup
├── assets/                 # Static assets
│   ├── README.md          # Asset documentation
│   └── sample-profile.js  # Sample image placeholder
├── __tests__/             # Test files
│   └── ProfileCard.test.js # Component tests
├── App.js                 # Main app entry point
├── app.json              # Expo configuration
├── babel.config.js       # Babel configuration
├── package.json          # Dependencies and scripts
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
└── README.md             # This file
```

## 🛠️ Setup & Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

### Installation Steps

1. **Navigate to mobile directory**

   ```bash
   cd mobile
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on specific platforms**

   ```bash
   # iOS Simulator
   npm run ios

   # Android Emulator
   npm run android

   # Web browser
   npm run web
   ```

## 📱 Available Scripts

### Development

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser

### Testing

- `npm test` - Run Jest test suite
- `npm run test:watch` - Run tests in watch mode

### Code Quality

- `npm run lint` - Run ESLint for code quality checks
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 🧪 Testing

The app includes a comprehensive testing setup using Jest and React Native Testing Library.

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

### Test Structure

- Component tests in `__tests__/` directory
- Focus on user interactions and prop handling
- Mock external dependencies appropriately

## 🎨 Styling & Design

### Design System

- **Primary Color**: `#007ACC` (Blue)
- **Background**: `#f5f5f5` (Light gray)
- **Text Colors**: `#333` (Primary), `#666` (Secondary)
- **Card Background**: `#fff` (White)

### Typography

- **Headers**: Bold, 18-28px
- **Body Text**: Regular, 14-16px
- **Captions**: Medium, 12-14px

### Layout Principles

- 16px horizontal margins
- 8px vertical spacing for cards
- 12px border radius for cards
- Consistent shadow elevation

## 🔧 Configuration

### Expo Configuration (app.json)

- App name and slug configuration
- Platform-specific settings
- Asset bundle patterns
- Icon and splash screen setup

### ESLint Rules

- Extends Expo and React Native recommended configs
- Custom rules for consistency
- Import/export validation
- React Native specific linting

### Prettier Configuration

- 2-space indentation
- Single quotes for strings
- Semicolons required
- 100 character line length

## 🚧 Troubleshooting

### Common Issues

#### 1. Metro bundler issues

```bash
# Clear Metro cache
npx expo start --clear
```

#### 2. iOS Simulator not opening

```bash
# Reset iOS Simulator
xcrun simctl erase all
```

#### 3. Android emulator connectivity

```bash
# Check ADB connection
adb devices
```

#### 4. Node modules issues

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

#### 5. Expo CLI issues

```bash
# Update Expo CLI
npm install -g @expo/cli@latest
```

### Performance Tips

- Use `ScrollView` with `removeClippedSubviews` for large lists
- Implement `FlatList` for very large datasets
- Optimize images with proper resize modes
- Use `React.memo` for expensive components

## 🔮 Future Enhancements

### Phase 1: Core Features

- [ ] Connect to backend API for real data
- [ ] Implement user authentication
- [ ] Add profile creation/editing functionality
- [ ] Implement AI content generation

### Phase 2: Advanced Features

- [ ] Push notifications for content updates
- [ ] Offline support with local caching
- [ ] Social media platform integration
- [ ] Analytics and performance tracking

### Phase 3: Polish & Scale

- [ ] Dark mode theme support
- [ ] Internationalization (i18n)
- [ ] Advanced animations and transitions
- [ ] Performance optimization
- [ ] Accessibility improvements

### Phase 4: AI Integration

- [ ] Real-time AI content generation
- [ ] Voice synthesis integration
- [ ] Video content creation
- [ ] Advanced personality customization

## 🤝 Contributing

### Development Workflow

1. Create feature branch from main
2. Implement changes with proper testing
3. Run linting and tests before committing
4. Submit pull request with detailed description

### Code Style Guidelines

- Follow ESLint and Prettier configurations
- Use JSDoc comments for component documentation
- Write meaningful test descriptions
- Keep components focused and reusable

### Testing Requirements

- Write tests for new components
- Maintain test coverage above 80%
- Test user interactions and edge cases
- Mock external dependencies properly

## 📚 Resources

### Documentation

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Jest Testing](https://jestjs.io/docs/tutorial-react-native)

### Community

- [Expo Community](https://expo.dev/community)
- [React Native Community](https://reactnative.dev/community/overview)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## 📞 Support

For questions, issues, or contributions:

- Open an issue in the main repository
- Check the troubleshooting section above
- Review Expo and React Native documentation
- Ask in community forums

---

**Note**: This mobile app is part of the larger AI Influencer platform. For backend API documentation, see the `backend/` directory. For web frontend documentation, see the `frontend/` directory.
