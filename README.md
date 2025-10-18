# Job Portal Frontend

A modern, responsive frontend application for a job portal platform, providing seamless job search and application experiences.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Key Features](#key-features)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Browser Support](#browser-support)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- 🔐 User authentication (Login/Register)
- 👤 User profile management
- 💼 Job listing and search functionality
- 🔍 Advanced job filtering and sorting
- 📝 Job application management
- 📄 Resume/CV upload and management
- 📱 Fully responsive design
- 🎨 Modern and intuitive UI/UX
- ⚡ Fast and optimized performance
- 🔔 Real-time notifications
- 📊 Dashboard for applicants and employers

## 🛠 Tech Stack

**Core:**
- React.js / Next.js / Vue.js (specify your framework)
- JavaScript (ES6+) / TypeScript
- HTML5 & CSS3

**Styling:**
- CSS Modules / Styled Components / Tailwind CSS
- Responsive Design
- Material-UI / Ant Design / Bootstrap (specify)

**State Management:**
- Redux / Context API / Zustand
- Redux Toolkit (if applicable)

**HTTP Client:**
- Axios / Fetch API

**Routing:**
- React Router DOM

**Form Handling:**
- React Hook Form / Formik
- Yup for validation

**Additional Libraries:**
- date-fns / moment.js for date handling
- react-toastify for notifications
- react-icons for icons

## 📦 Prerequisites

Before running this application, ensure you have:

- Node.js (v14.x or higher)
- npm (v6.x or higher) or yarn (v1.22.x or higher)
- Git
- Backend API running (see backend README)

## 🚀 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd job-portal-frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

## ⚙️ Configuration

1. Create a `.env` file in the root directory:
```env
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_API_TIMEOUT=10000
REACT_APP_MAX_FILE_SIZE=5242880
REACT_APP_ALLOWED_FILE_TYPES=.pdf,.doc,.docx
```

2. For production, create `.env.production`:
```env
REACT_APP_API_URL=https://your-production-api.com/api
REACT_APP_API_TIMEOUT=10000
REACT_APP_MAX_FILE_SIZE=5242880
REACT_APP_ALLOWED_FILE_TYPES=.pdf,.doc,.docx
```

**Environment Variables:**
- `REACT_APP_API_URL` - Backend API base URL
- `REACT_APP_API_TIMEOUT` - API request timeout in milliseconds
- `REACT_APP_MAX_FILE_SIZE` - Maximum file upload size in bytes (5MB)
- `REACT_APP_ALLOWED_FILE_TYPES` - Allowed file extensions for uploads

## 🏃 Running the Application

### Development Mode

```bash
npm start
# or
yarn start
```

The application will open at [http://localhost:3000](http://localhost:3000)

Features in development mode:
- Hot Module Replacement (HMR)
- Source maps for debugging
- Error overlay
- Fast refresh

### Running Tests

```bash
npm test
# or
yarn test
```

### Run Tests with Coverage

```bash
npm test -- --coverage
# or
yarn test --coverage
```

## 🏗️ Building for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `build` folder with:
- Minified code
- Optimized bundles
- Compressed assets
- Cache-busting hashes

### Preview Production Build

```bash
npm install -g serve
serve -s build
```

## 📁 Project Structure

```
job-portal-frontend/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── assets/
├── src/
│   ├── components/        # Reusable components
│   │   ├── common/       # Common UI components
│   │   ├── layout/       # Layout components
│   │   ├── auth/         # Authentication components
│   │   └── jobs/         # Job-related components
│   ├── pages/            # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Jobs.jsx
│   │   ├── JobDetails.jsx
│   │   ├── Profile.jsx
│   │   └── Dashboard.jsx
│   ├── services/         # API services
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── jobService.js
│   ├── store/            # State management
│   │   ├── store.js
│   │   ├── slices/
│   │   └── actions/
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   │   ├── validation.js
│   │   ├── helpers.js
│   │   └── constants.js
│   ├── styles/           # Global styles
│   │   ├── global.css
│   │   └── variables.css
│   ├── assets/           # Images, fonts, etc.
│   ├── routes/           # Route configurations
│   ├── App.jsx           # Main App component
│   └── index.js          # Entry point
├── .env                  # Environment variables
├── .env.production       # Production environment variables
├── .gitignore           # Git ignore rules
├── package.json         # Dependencies and scripts
├── README.md            # Project documentation
└── .eslintrc.js         # ESLint configuration
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode |
| `npm test` | Launches the test runner |
| `npm run build` | Builds the app for production |
| `npm run eject` | Ejects from Create React App (one-way) |
| `npm run lint` | Runs ESLint to check code quality |
| `npm run format` | Formats code with Prettier |

## 🎯 Key Features

### For Job Seekers
- Browse and search thousands of jobs
- Advanced filtering (location, salary, type, experience)
- Save favorite jobs
- Apply for jobs with one click
- Track application status
- Upload and manage resumes
- Get personalized job recommendations

### For Employers
- Post job openings
- Manage job listings
- View and filter applications
- Candidate search and filtering
- Application tracking system
- Analytics and insights

### General Features
- Secure authentication with JWT
- Real-time updates
- Responsive design for all devices
- Dark/Light theme toggle
- Accessibility compliant (WCAG 2.1)
- SEO optimized
- Performance optimized

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token received from backend
3. Token stored in localStorage/sessionStorage
4. Token included in API request headers
5. Protected routes check for valid token
6. Automatic token refresh (if implemented)
7. Logout clears token and user data

## 🌐 API Integration

### API Service Setup

```javascript
// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: process.env.REACT_APP_API_TIMEOUT,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

## 🚀 Deployment

### Netlify

```bash
npm run build
# Deploy the build folder
```

### Vercel

```bash
vercel --prod
```

### GitHub Pages

```bash
npm install gh-pages --save-dev
# Add to package.json:
# "homepage": "https://yourusername.github.io/job-portal"
# "predeploy": "npm run build"
# "deploy": "gh-pages -d build"

npm run deploy
```

### Docker

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npx", "serve", "-s", "build"]
```

## 🌍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests (with Cypress)
```bash
npm run cypress:open
```

## 📱 Responsive Breakpoints

```css
/* Mobile: 320px - 767px */
/* Tablet: 768px - 1023px */
/* Desktop: 1024px and above */
```

## 🎨 Theming

The application supports light and dark themes. Toggle can be accessed from the user menu or settings page.

## ♿ Accessibility

- Semantic HTML
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatible
- Color contrast compliance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful commit messages
- Add comments for complex logic
- Write tests for new features

## 📝 License

This project is licensed under the ISC License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- React.js community
- Open source contributors
- UI/UX inspiration from leading job portals

## 📞 Support

For support, email support@jobportal.com or create an issue in the repository.

## 🐛 Known Issues

Check the [Issues](https://github.com/yourusername/job-portal-frontend/issues) page for known bugs and feature requests.

## 📈 Roadmap

- [ ] Add real-time chat between employers and candidates
- [ ] Implement video interview scheduling
- [ ] Add AI-powered resume builder
- [ ] Integrate payment gateway for premium features
- [ ] Add multi-language support
- [ ] Implement Progressive Web App (PWA) features

---

**Made with ❤️ for connecting talent with opportunity**