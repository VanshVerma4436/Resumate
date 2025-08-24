# Resumate - AI Resume & Cover Letter Generator

Resumate is a modern, AI-powered web application that generates tailored resumes and cover letters based on job descriptions and candidate details. Built with React and featuring a beautiful, responsive UI, it helps job seekers create professional, ATS-friendly documents that stand out to employers.

## ✨ Features

- **AI-Powered Generation**: Advanced algorithms analyze job descriptions and tailor content accordingly
- **ATS-Optimized**: Resumes designed to pass Applicant Tracking Systems with relevant keywords
- **Professional Templates**: Clean, modern formatting that maintains professionalism
- **Instant Generation**: Create both resume and cover letter in seconds
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Export Options**: Download documents as text files or copy to clipboard
- **User-Friendly Interface**: Intuitive design with step-by-step guidance

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Resumate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

## 📁 Project Structure

```
Resumate/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Header.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Generator.js
│   │   └── About.js
│   ├── utils/
│   │   └── aiGenerator.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## 🛠️ Technology Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Notifications**: React Hot Toast
- **Build Tool**: Create React App

## 🎯 How It Works

### 1. Input Collection
Users provide their personal information, work experience, education, skills, and career objectives through an intuitive form interface.

### 2. Job Analysis
The AI analyzes the provided job description to extract relevant keywords and requirements.

### 3. Content Generation
Using the master prompt and AI algorithms, the system generates:
- **Resume**: Professional summary, tailored skills, experience highlights, education, and certifications
- **Cover Letter**: Personalized greeting, introduction, body paragraphs, and closing

### 4. Output Delivery
Generated documents are displayed in a clean format with options to copy to clipboard or download as text files.

## 🎨 Key Components

### AI Generator (`src/utils/aiGenerator.js`)
The core AI logic that:
- Extracts keywords from job descriptions
- Generates tailored professional summaries
- Prioritizes relevant skills and experience
- Creates compelling cover letter content
- Formats documents for display and export

### Generator Page (`src/pages/Generator.js`)
The main application interface featuring:
- Tabbed form interface for candidate and job details
- Real-time form validation
- AI generation with loading states
- Results display with export options

### Home Page (`src/pages/Home.js`)
Landing page showcasing:
- Hero section with call-to-action
- Feature highlights
- User testimonials
- Statistics and social proof

## 🎯 Master Prompt Implementation

The application implements the master prompt you provided:

> "You are an expert career consultant, resume strategist, and cover letter writer. Based on the candidate details and the target job description, generate both a polished, ATS-friendly resume and a tailored cover letter. Optimize both documents for the role by highlighting relevant skills, measurable achievements, and keywords from the job posting. Maintain professionalism, clarity, and impact."

### Resume Features:
- ✅ Clear sections: Summary, Skills, Experience, Education, Certifications
- ✅ Concise bullet points with strong action verbs
- ✅ Quantifiable results and relevant expertise
- ✅ ATS compatibility (no tables, images, or unusual formatting)

### Cover Letter Features:
- ✅ One-page format
- ✅ Professional structure: Greeting, Intro, Body, Closing
- ✅ Compelling and customized content
- ✅ Enthusiasm and call-to-action

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 🔧 Customization

### Styling
The application uses Tailwind CSS for styling. Customize colors, fonts, and components in:
- `tailwind.config.js` - Theme configuration
- `src/index.css` - Custom CSS classes

### AI Logic
Modify the AI generation logic in `src/utils/aiGenerator.js`:
- Adjust keyword extraction algorithms
- Customize content generation prompts
- Modify formatting functions

### Components
Add new features by creating components in `src/components/` and integrating them into the main pages.

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured interface with side-by-side forms
- **Tablet**: Adapted layout with stacked sections
- **Mobile**: Touch-friendly interface with simplified navigation

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#3b82f6 to #1d4ed8)
- **Secondary**: Gray scale (#f8fafc to #0f172a)
- **Accent**: Purple (#8b5cf6)

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Cards**: White background with subtle shadows
- **Buttons**: Primary (blue) and Secondary (white) variants
- **Inputs**: Clean borders with focus states

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit: `git commit -m 'Add feature'`
5. Push: `git push origin feature-name`
6. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For support, questions, or feature requests:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🎉 Acknowledgments

- Built with React and modern web technologies
- Inspired by the need for better job application tools
- Designed for job seekers worldwide

---

**Resumate** - Transform your career with AI-powered resume and cover letter generation! 🚀
