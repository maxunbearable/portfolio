# Max Petrov - Portfolio Website

A professional portfolio website built with React, Chakra UI, Formik, and Yup. This single-page application showcases my work experience, projects, and provides a contact form for potential clients and collaborators.

## Features

### 1. **Header Section**
- Fixed navigation bar with smooth scroll behavior
- External links to social media (Email, GitHub, LinkedIn)
- Internal navigation to Projects and Contact sections
- **Bonus**: Hide/show animation based on scroll direction

### 2. **Landing Section**
- Avatar image
- Professional greeting and bio
- Clean, centered layout

### 3. **Featured Projects Section**
- Grid layout displaying project cards
- Projects based on real work experience:
  - Multifunctional Audit Platform (Python, Angular, PostgreSQL)
  - IoT Gateway Solution (Angular, Node.js)
  - Ad Management Platform (React, Node.js)
  - Business Planning Software (Angular, React, Monorepo)

### 4. **Contact Me Section**
- Form with Formik validation using Yup schema
- Fields: Name, Email, Type of Enquiry, Message
- Real-time validation with error messages
- Loading state during submission
- Success/Error alerts using Chakra UI

## Technologies Used

- **React 18.2.0** - UI library
- **TypeScript 4.9.5** - Static type checking
- **Chakra UI** - Component library for beautiful, accessible UI
- **Formik** - Form management
- **Yup** - Schema validation
- **FontAwesome** - Icons for social links and UI elements
- **Framer Motion** - Animation support (via Chakra UI)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view in the browser.

## Testing

Run unit tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage
```

## Deployment

Deploy to GitHub Pages:
```bash
npm run deploy
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Live Site**: https://maxunbearable.github.io/portfolio

## Project Structure

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/                    # React components
│   │   ├── Card.tsx
│   │   ├── ContactMeSection.tsx
│   │   ├── Footer.tsx
│   │   ├── FullScreenSection.tsx
│   │   ├── Header.tsx
│   │   ├── LandingSection.tsx
│   │   └── ProjectsSection.tsx
│   ├── constants/                     # Application constants
│   │   ├── colors.ts
│   │   ├── personalInfo.ts
│   │   └── index.ts
│   ├── context/                       # React context
│   │   └── alertContext.tsx
│   ├── hooks/                         # Custom React hooks
│   │   └── useSubmit.ts
│   ├── types/                         # TypeScript type definitions
│   │   ├── alert.ts
│   │   ├── common.ts
│   │   ├── form.ts
│   │   ├── project.ts
│   │   ├── props.ts
│   │   ├── social.ts
│   │   └── index.ts
│   ├── images/                        # Static assets
│   │   └── my photo.jpeg
│   ├── App.tsx                        # Main app component
│   ├── index.tsx                      # Entry point
│   ├── index.css                      # Global styles
│   └── react-app-env.d.ts             # TypeScript declarations
├── package.json
├── tsconfig.json                      # TypeScript configuration
└── README.md
```

## Key Implementation Details

### Architecture
- **Type-Safe**: All components and hooks use TypeScript interfaces
- **Centralized Constants**: Colors and personal info in separate constants files
- **Clean Code**: No comments in code, self-documenting structure
- **Reusable Types**: All interfaces extracted to dedicated type files

### Header Animation (Bonus Feature)
The header implements a scroll-based show/hide animation:
- Scrolling down: Header slides up and hides
- Scrolling up: Header slides down and shows
- Uses `useEffect`, `useRef`, and scroll event listeners

### Form Validation
The contact form uses Formik with Yup validation:
- **Name**: Required field
- **Email**: Must be valid email format and required
- **Message**: Minimum 25 characters and required

### Form Submission
- Simulated API call with 50% success/fail rate
- Loading indicator during submission
- Success: Shows alert with user's name, resets form
- Error: Shows error alert, keeps form data

### UI/UX Enhancements
- Hover effects on project cards
- Smooth transitions and animations
- Responsive design with Chakra UI
- Professional color scheme

## Contact Information

- **Email**: hypnofroghs@gmail.com
- **Location**: Kyiv, Ukraine
- **GitHub**: [github.com/maxunbearable](https://github.com/maxunbearable)
- **LinkedIn**: [linkedin.com/in/max-petrov-dev](https://www.linkedin.com/in/max-petrov-dev/)

## Professional Summary

Full-stack Web Developer with over 5 years of experience specializing in:
- **Frontend**: Angular, React, TypeScript, HTML/SASS
- **Backend**: Node.js, Express, NestJS, Python, FastAPI
- **Databases**: PostgreSQL, MongoDB
- **Tools**: Docker, Git, Jest, Cypress, Nx Monorepo

## License

This project is open source and available for educational purposes.

---

**Built with ❤️ by Max Petrov**

