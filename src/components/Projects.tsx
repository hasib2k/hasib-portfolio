'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      title: "WyzrFriends Social Platform",
      slug: "wyzrfriends-social-platform",
      github: "https://wyzrfriends.com/",
      live: "https://wyzrfriends.com/",
  description: "A vibrant, full-featured social networking platform enabling real-time chat, group creation, event management, and media sharing. Built with scalable cloud technologies, it offers push notifications, privacy controls, and a modern, mobile-friendly UI. Designed for seamless user experience, community engagement, and secure interactions across devices.",
    },
    {
      title: "JICA Official Website",
      slug: "jica-official-website",
      github: "https://www.jica.go.jp/english/",
      live: "https://www.jica.go.jp/english/",
  description: "Official portal for the Japan International Cooperation Agency, providing global development resources, project updates, news, and interactive data tools. Features multilingual support, advanced search, accessibility enhancements, and responsive design. Built for high performance, security, and seamless user experience across devices.",
    },
    {
      title: "Marcel Grace Website",
      slug: "marcel-grace-website",
      github: "https://github.com/hasib2k/marcel_grace",
      live: "https://www.marcelgrace.com/",
  description: "Professional website for Marcel Grace, a software development company. Features a dynamic portfolio, service listings, client testimonials, and contact forms. Built with modern frameworks for fast performance, SEO, and accessibility. The site uses a clean, modern UI/UX with interactive elements and mobile-first design principles.",
    },
    {
      title: "Hasib Portfolio Website",
      slug: "react-nextjs-portfolio",
      github: "https://github.com/hasib2k/hasib-portfolio",
      live: "https://hasibportfolio.vercel.app/",
  description: "A modern, responsive portfolio website featuring animated hero section, interactive project showcases, contact form, FAQ, and blog. Built with Next.js, React, and Tailwind CSS, it emphasizes performance, accessibility, and a professional blue glassmorphism design. Includes smooth transitions, mobile-first layouts, and integration with social media and downloadable resume.",
    },
    {
      title: "Sultanpur Al-Falah Islamic Center Website",
      slug: "sultanpur-al-falah-islamic-center-website",
      github: null,
      live: "https://safic.vercel.app/",
  description: "A comprehensive, community-focused website for Sultanpur Al-Falah Islamic Center. Features daily prayer times, event calendar, news updates, educational resources, and donation options. Built with modern web technologies for accessibility, mobile responsiveness, and ease of use, supporting the local community and visitors.",
    }
  ];

  return (
    <section className="py-10 sm:py-20" style={{background: 'linear-gradient(135deg, #F5F6F7 0%, #B7C9E2 100%)'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6" style={{color: '#104F8F'}}>
            Featured Projects
          </h2>
          <p className="text-base sm:text-xl max-w-2xl sm:max-w-3xl mx-auto" style={{color: '#104F8F'}}>
            Here are some of my recent projects that showcase my skills in full-stack development,
            modern frameworks, and problem-solving abilities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => {
            const projectRoute = `/projects/${project.slug}`;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="group relative rounded-2xl p-4 sm:p-5 transition-all duration-300 border backdrop-blur-md bg-white/10 shadow-lg w-full flex flex-col h-full min-h-[220px] sm:min-h-[240px]"
                style={{ borderColor: '#B7C9E2' }}
              >
                {/* Floating icon */}
                <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300"
                     style={{backgroundColor: '#104F8F'}}>
                  <div className="w-5 h-5 rounded-full bg-white/30"></div>
                </div>

                {/* No logo/image */}
                <a
                  href={project.live ? project.live : projectRoute}
                  className="block focus:outline-none"
                  target={project.live ? "_blank" : undefined}
                  rel={project.live ? "noopener noreferrer" : undefined}
                >
                  <h3 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-3 transition-colors duration-300" style={{color: '#104F8F'}}>
                    {project.title}
                  </h3>
                  <p className="mb-4 sm:mb-5 text-sm sm:text-base min-h-[32px] sm:min-h-[40px]" style={{color: '#104F8F'}}>{project.description}</p>
                </a>

                {/* Enhanced Links - always at bottom */}
                <div className="mt-auto flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-1 sm:py-1.5 rounded-xl font-medium transition-all duration-200 bg-[#104F8F] text-white hover:bg-[#0d4073]"
                  >
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-10 sm:mt-16"
        >
          <a
            href="/projects"
            className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-1.5 sm:py-2 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl bg-[#104F8F] text-white hover:bg-[#0d4073]"
          >
            <Github size={20} className="sm:size-6" />
            View All Projects
          </a>
        </motion.div>
      </div>
    </section>
  )
}
