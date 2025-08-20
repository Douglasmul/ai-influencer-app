# AI Influencer App - Frontend

This is the frontend React application for the AI Influencer App. The project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app) and provides a modern web interface for creating and managing virtual influencer personas.

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation & Development

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The app will open in your browser at `http://localhost:3000`.

## 📚 Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

## 🏗️ Project Structure

```
frontend/
├── public/          # Static assets
├── src/
│   ├── components/  # React components (future)
│   │   ├── Influencer/  # Influencer management components
│   │   ├── Profile/     # Profile components
│   │   ├── Posts/       # Content generation components
│   │   └── UI/          # Common UI components
│   ├── App.js       # Main application component
│   └── index.js     # React app entry point
└── package.json     # Dependencies and scripts
```

## 🎯 Features

The frontend currently displays:
- Welcome message and app description
- Feature roadmap and upcoming capabilities
- Responsive design with modern styling

### Planned Features:
- Virtual influencer profile creation
- AI-generated realistic images (Stable Diffusion)
- AI-powered social media posts (GPT)
- Multi-profile management
- Content scheduling and analytics

## 🔗 Backend Integration

This frontend is designed to work with the AI Influencer App backend. Make sure the backend server is running on `http://localhost:5000` for full functionality.

## 🤝 Contributing

When adding new features:
1. Create components in appropriate directories under `src/components/`
2. Follow React best practices and hooks patterns
3. Ensure responsive design compatibility
4. Update this README with new features

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
