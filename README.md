# Martivo - Martial Arts Training Website

A modern, responsive website for martial arts training centers built with Next.js and Tailwind CSS. This project features a clean, professional design with smooth animations and an organized component structure.

![Martivo Banner](public/banner.jpg)

## 🚀 Tech Stack

- **Framework:** [Next.js 14+](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Image Optimization:** Next.js Image Component
- **Language:** JavaScript (ES6+)
- **Font:** Geist Font Family

## 📋 Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Modern UI/UX with smooth animations
- ✅ Optimized images with Next.js Image component
- ✅ SEO-friendly structure
- ✅ Component-based architecture
- ✅ Separated data management
- ✅ Interactive elements and hover effects
- ✅ Fast loading and performance optimized

## 🎨 Sections

The website consists of **8 main sections**:

### 1. **Header/Navigation**
- Fixed navigation bar with smooth scrolling
- Responsive mobile menu
- Logo and site branding
- 7 navigation links (Home, About, Programs, Events, Pages, Blog, Contact)

### 2. **Hero Section**
- Large headline with call-to-action
- Featured image with decorative elements
- Social media links
- Statistics card (500+ Active Students)
- Engaging gradient background

### 3. **Features Section**
- 3 feature cards:
  - Expert Instructors
  - All Skill Levels
  - Modern Facilities
- Icon-based design with hover effects

### 4. **Programs Section (About Us)**
- Dual image display with animations
- "About Us" content section
- 8 interactive program cards:
  - Lesson of Karate
  - Kickboxing
  - Self Defense
  - And more...
- Pagination dots for navigation

### 5. **Programs Cards Section**
- 4 detailed program showcases:
  1. Dojo Training
  2. Kata & Techniques
  3. Bushido Spirit
  4. Kumite Sessions
- Alternating image/text layout
- Numbered badges
- "View All Programs" CTA

### 6. **Pricing Section**
- 3 pricing tiers:
  1. Basic Plan ($29/month)
  2. Premium Plan ($49/month) - Featured
  3. Standard Plan ($39/month)
- Feature comparison list
- Trust indicators (No hidden fees, Cancel anytime, Money-back guarantee)

### 7. **Events Section**
- 3 upcoming events:
  - Karate Grand Prix Ostrava
  - Martial Arts Championship
  - Karate Masters Event
- Date and time information
- Circular image cards with hover effects

### 8. **Team Section**
- 4 instructor profiles:
  - Sara Lee - SR. MARTIAL ARTS
  - Savanna Hahn - STRENGTH TRAINERS
  - Mike Johnson - SELF-DEFENSE EXPERT
  - Leilani Smitham - PUNCHING EXPERTS
- Social media links (Facebook, Twitter, Instagram)
- "View All Instructors" button

### 9. **Statistics Section**
- 4 key metrics:
  - 1,500+ Happy Students
  - 250+ Expert Trainers
  - 50+ Martial Arts Programs
  - 100+ Awards Won

### 10. **News/Blog Section**
- 4 featured articles with:
  - Featured images
  - Publication date
  - Author information
  - Excerpt and "Read More" link
- "View All Articles" button

### 11. **Footer**
- Company information and logo
- About Martivo links
- Quick contact information
- Newsletter subscription form
- Social media links
- Copyright information

## 📁 Project Structure

```
martivo/
├── app/
│   ├── layout.js              # Root layout
│   ├── page.js                # Homepage
│   └── globals.css            # Global styles
├── components/
│   ├── data/
│   │   ├── index.js           # Central data export
│   │   ├── programsData.js    # Programs section data
│   │   ├── programsCardsData.js
│   │   ├── pricingData.js     # Pricing plans data
│   │   ├── eventsData.js      # Events data
│   │   ├── teamData.js        # Team members data
│   │   ├── statsData.js       # Statistics data
│   │   ├── newsData.js        # News/Blog data
│   │   └── navigationData.js  # Navigation & site config
│   ├── Header.js              # Navigation component
│   ├── Hero.js                # Hero section
│   ├── ProgramsSection.js     # Programs with cards
│   ├── ProgramsCardsSection.js # Detailed programs
│   ├── PricingSection.js      # Pricing plans
│   ├── EventsTeamSection.js   # Events & Team
│   ├── StatsNewsSection.js    # Statistics & News
│   └── Footer.js              # Footer component
├── public/
│   ├── banner.jpg
│   ├── front.jpg
│   ├── gloves.jpg
│   ├── kata.jpg
│   ├── Bushido.jpg
│   ├── kumte.jpg
│   ├── femaleTeacher.jpg
│   ├── femaleTeacher2.jpg
│   ├── maleTeacher.jpg
│   ├── maleTeacher2.jpg
│   ├── first.jpg
│   ├── training.jpg
│   ├── diciplne.jpg
│   └── recovery.jpg
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/martivo.git
cd martivo
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Add your images to the `public/` folder (refer to the project structure above)

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization

### Update Site Content

All content is stored in separate data files under `components/data/`. To update:

1. **Navigation**: Edit `components/data/navigationData.js`
2. **Programs**: Edit `components/data/programsData.js` or `programsCardsData.js`
3. **Pricing**: Edit `components/data/pricingData.js`
4. **Events**: Edit `components/data/eventsData.js`
5. **Team Members**: Edit `components/data/teamData.js`
6. **Statistics**: Edit `components/data/statsData.js`
7. **News/Blog**: Edit `components/data/newsData.js`

### Update Styling

- **Colors**: Modify Tailwind classes throughout components
- **Fonts**: Update in `app/layout.js`
- **Global Styles**: Edit `app/globals.css`

### Add Images

Place your images in the `public/` folder and reference them as `/image-name.jpg` in the data files.

## 🎨 Color Scheme

- **Primary**: Orange (#F97316)
- **Secondary**: Slate (#1E293B)
- **Accent**: Amber (#F59E0B)
- **Background**: White & Orange/Rose gradients
- **Text**: Slate-900, Slate-700, Slate-600

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## 📦 Key Dependencies

```json
{
  "next": "^14.x",
  "react": "^18.x",
  "react-dom": "^18.x",
  "lucide-react": "^0.x",
  "tailwindcss": "^3.x"
}
```

## 🌐 Deployment

### Deploy on Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com/new):

1. Push your code to GitHub
2. Import your repository to Vercel
3. Vercel will automatically detect Next.js and configure the build
4. Your site will be live in minutes!

### Other Platforms

- **Netlify**: Use the Next.js plugin
- **AWS Amplify**: Configure for Next.js SSR
- **Railway**: One-click deployment
- **DigitalOcean App Platform**: Supports Next.js

Check out [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/icons/)
- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Design inspiration from modern martial arts websites
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide team for the beautiful icons

---

**Made with ❤️ and martial arts spirit** 🥋