# Excellence University Website

A modern, interactive website for Excellence University, showcasing academic excellence through cutting-edge web technologies and immersive user experiences.

## 🌟 Features

- **3D Campus Visualization**: Interactive 3D scene built with Three.js and React Three Fiber
- **Responsive Design**: Fully responsive layout optimized for all devices
- **Smooth Animations**: Powered by Framer Motion and GSAP for fluid user interactions
- **Modern UI Components**: Built with ShadCN UI and Tailwind CSS
- **Academic Departments**: Showcase of Computer Science, Engineering, and Business programs
- **Contact Integration**: Integrated contact forms and admission modals
- **Performance Optimized**: Built with Vite for fast development and optimized builds

## 🚀 Technologies Used

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom gradients and animations
- **UI Components**: ShadCN UI (Radix UI primitives)
- **3D Graphics**: Three.js with React Three Fiber and Drei
- **Animations**: Framer Motion and GSAP
- **Routing**: React Router DOM
- **State Management**: TanStack Query for data fetching
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Charts**: Recharts for data visualization

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/           # ShadCN UI components
│   ├── Navigation.tsx
│   └── AdmissionModal.tsx
├── pages/
│   ├── Homepage.tsx
│   ├── AboutUs.tsx
│   ├── Departments.tsx
│   ├── ContactUs.tsx
│   └── NotFound.tsx
├── assets/           # Images and media files
├── data/             # Static data files
├── hooks/            # Custom React hooks
└── lib/              # Utility functions
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd visionary-campus-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📜 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run lint` - Run ESLint for code quality
- `npm run preview` - Preview production build locally

## 🎨 Key Components

### Homepage
- Hero section with 3D campus scene
- Quick stats and navigation cards
- Smooth scroll animations and interactive elements

### Departments
- Showcase of academic departments (CS, Engineering, Business)
- Interactive cards with hover effects
- Detailed program information

### Navigation
- Responsive navigation bar
- Mobile-friendly hamburger menu
- Smooth scroll to sections

### 3D Scene
- OrbitControls for user interaction
- Animated floating elements
- Dynamic lighting and materials

## 🎯 Academic Programs

The website features three main departments:

1. **Computer Science** - Cutting-edge technology education
2. **Engineering** - Innovation and problem-solving focus
3. **Business** - Leadership and entrepreneurship training

## 📱 Responsive Design

- Mobile-first approach with Tailwind CSS
- Adaptive layouts for tablets and desktops
- Touch-friendly interactions
- Optimized performance across devices

## 🚀 Deployment

The project is optimized for deployment on modern hosting platforms:

- **Vercel**: Recommended for React apps
- **Netlify**: Great for static sites with forms
- **GitHub Pages**: Free hosting option

Simply run `npm run build` and deploy the `dist` folder.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

Excellence University
- Website: [excellence-university.edu](https://excellence-university.edu)
- Email: admissions@excellence-university.edu
- Twitter: [@excellence_uni](https://twitter.com/excellence_uni)

---

*Built with ❤️ for academic excellence and innovation*
