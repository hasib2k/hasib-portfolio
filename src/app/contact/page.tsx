'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, ChevronDown } from 'lucide-react'

// FAQ Item Component with smooth dropdown
function FAQItem({ 
  question, 
  answer, 
  isOpen, 
  onToggle 
}: { 
  question: string; 
  answer: string; 
  isOpen: boolean; 
  onToggle: () => void; 
}) {
  return (
    <div
      className={`rounded-2xl border-2 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl transition-all duration-300 overflow-hidden ring-1 ring-[#B7C9E2]/20 relative backdrop-blur-md ${isOpen ? 'border-[#104F8F]' : 'border-[#B7C9E2]/60'}`}
    >
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between px-3 py-2 md:px-6 md:py-4 text-left rounded-2xl focus:outline-none transition-all duration-200 ${isOpen ? 'bg-[#104F8F]/10' : ''}`}
        aria-expanded={isOpen}
      >
        <h3 className={`text-sm md:text-lg font-semibold transition-colors duration-200 ${isOpen ? 'text-[#104F8F]' : 'text-[#104F8F]/90'}`}>
          {question}
        </h3>
        <span className="flex-shrink-0 ml-2 md:ml-4">
          <span className={`inline-block transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            <ChevronDown className="w-5 h-5 md:w-6 md:h-6" style={{color: '#104F8F'}} />
          </span>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        style={{background: isOpen ? 'linear-gradient(120deg, rgba(183,201,226,0.10) 0%, rgba(255,255,255,0.18) 100%)' : undefined}}
      >
        <div className="px-3 md:px-6 pb-3 md:pb-5">
          <div className="w-full h-px mb-2 md:mb-3 bg-[#B7C9E2]/40 rounded-full" />
          <p className="leading-relaxed text-[#104F8F] text-xs md:text-base">
            {answer}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function ContactPage() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null)
  const [formSent, setFormSent] = useState(false)

  const faqData = [
    {
      question: "What QA and frontend services do you offer?",
      answer: "I specialize in comprehensive software quality assurance including manual testing, automated testing, API testing, and performance testing. Additionally, I provide frontend development services using React, JavaScript, and modern web technologies with thorough testing coverage."
    },
    {
      question: "What's your typical testing and development timeline?",
      answer: "Testing timelines vary based on project complexity. Simple applications typically require 1-2 weeks for comprehensive testing, while larger applications may need 3-8 weeks. Frontend development projects usually take 2-6 weeks depending on requirements and testing coverage."
    },
    {
      question: "Do you work with international clients for QA projects?",
      answer: "Yes! I work with clients worldwide and am experienced in remote QA collaboration. I'm flexible with meeting times to accommodate different time zones and can adapt to various testing methodologies and reporting requirements."
    },
    {
      question: "How do you handle QA reporting and communication?",
      answer: "I believe in transparent communication throughout the QA process. I provide detailed bug reports, testing progress updates, use industry-standard tools like JIRA for tracking, and am available for regular standups and review meetings as needed."
    },
    {
      question: "Can you help set up automated testing frameworks?",
      answer: "Absolutely! I can design and implement automated testing frameworks using tools like Selenium, Cypress, and Playwright, tailored to your application's needs for robust and maintainable test coverage."
    },
    {
      question: "What is your approach to ensuring accessibility in frontend projects?",
      answer: "I follow best practices for accessibility (a11y), including semantic HTML, ARIA roles, keyboard navigation, and color contrast checks, to ensure your web applications are usable by everyone."
    }
  ]

  const handleFAQToggle = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen py-20" style={{background: 'linear-gradient(135deg, #F5F6F7 0%, #B7C9E2 100%)'}}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{color: '#104F8F'}}>
              Let&apos;s <span style={{color: '#104F8F'}}>Connect</span>
            </h1>
            <div className="w-24 h-1 mx-auto rounded-full" style={{backgroundColor: '#104F8F'}}></div>
            <p className="text-xl max-w-3xl mx-auto mt-6 leading-relaxed" style={{color: '#104F8F'}}>
              I&apos;m based in Bangladesh and available for both remote and on-site QA and frontend development opportunities. 
              Feel free to reach out through any of the channels below for testing or development projects.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Methods */}
              <div className="space-y-2">
                <a 
                  href="mailto:hasibahmed.ig@gmail.com"
                  className="flex items-center gap-2 md:gap-4 p-2 md:p-3 rounded-2xl border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl min-h-[44px] md:min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden transition-all duration-300"
                >
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-transform shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <Mail className="w-4 h-4 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-semibold mb-0.5 md:mb-1" style={{color: '#104F8F'}}>Email</h3>
                    <p className="text-xs md:font-medium" style={{color: '#104F8F'}}>hasibahmed.ig@gmail.com</p>
                    <div className="my-0.5 h-px w-6 bg-[#B7C9E2]/40 rounded-full" />
                    <p className="text-xs italic" style={{color: '#104F8F', opacity: 0.8}}>Best way to reach me</p>
                  </div>
                </a>

                <a 
                  href="tel:+8801706776711"
                  className="flex items-center gap-2 md:gap-4 p-2 md:p-3 rounded-2xl border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl min-h-[44px] md:min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden transition-all duration-300"
                >
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-transform shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <Phone className="w-4 h-4 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-semibold mb-0.5 md:mb-1" style={{color: '#104F8F'}}>Phone</h3>
                    <p className="text-xs md:font-medium" style={{color: '#104F8F'}}>+880 170 6776 711</p>
                    <div className="my-0.5 h-px w-6 bg-[#B7C9E2]/40 rounded-full" />
                    <p className="text-xs italic" style={{color: '#104F8F', opacity: 0.8}}>Available 9 AM - 8 PM</p>
                  </div>
                </a>

                <a 
                  href="https://t.me/hasib_ig"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 md:gap-4 p-2 md:p-3 rounded-2xl border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl min-h-[44px] md:min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden transition-all duration-300"
                >
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-transform shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <MessageSquare className="w-4 h-4 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-semibold mb-0.5 md:mb-1" style={{color: '#104F8F'}}>Telegram</h3>
                    <p className="text-xs md:font-medium" style={{color: '#104F8F'}}>@hasib_ig</p>
                    <div className="my-0.5 h-px w-6 bg-[#B7C9E2]/40 rounded-full" />
                    <p className="text-xs italic" style={{color: '#104F8F', opacity: 0.8}}>Quick messaging</p>
                  </div>
                </a>

                <div className="flex items-center gap-2 md:gap-4 p-2 md:p-3 rounded-2xl border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl min-h-[44px] md:min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden">
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <MapPin className="w-4 h-4 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-semibold mb-0.5 md:mb-1" style={{color: '#104F8F'}}>Location</h3>
                    <p className="text-xs md:font-medium" style={{color: '#104F8F'}}>Bangladesh</p>
                    <div className="my-0.5 h-px w-6 bg-[#B7C9E2]/40 rounded-full" />
                    <p className="text-xs italic" style={{color: '#104F8F', opacity: 0.8}}>Open to remote work worldwide</p>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="rounded-xl px-3 py-2 md:p-4 border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-md flex flex-col gap-1 md:gap-3 min-h-[36px] md:min-h-[48px] mt-2 ring-1 ring-[#B7C9E2]/20 relative overflow-hidden">
                <h3 className="text-sm md:text-xl font-semibold mb-1 md:mb-3 flex items-center gap-2" style={{color: '#104F8F'}}>
                  <Clock className="w-3 h-3 md:w-5 md:h-5" style={{color: '#104F8F'}} />
                  Current Availability
                </h3>
                <div className="space-y-1 md:space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs md:text-base" style={{color: '#104F8F'}}>Status</span>
                    <span className="px-1.5 md:px-3 py-0.5 md:py-1 text-xs md:text-sm font-medium rounded-lg bg-[#B7C9E2]/60 text-[#104F8F]">
                      Available for Projects
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs md:text-base" style={{color: '#104F8F'}}>Response Time</span>
                    <span className="font-medium text-xs md:text-base" style={{color: '#104F8F'}}>Within 24 hours</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs md:text-base" style={{color: '#104F8F'}}>Timezone</span>
                    <span className="font-medium text-xs md:text-base" style={{color: '#104F8F'}}>GMT+6 (Bangladesh)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form - Gmail Style */}
            <div className="rounded-xl px-3 py-2 md:p-4 border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-md flex flex-col gap-1 md:gap-3 min-h-[36px] md:min-h-[48px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden">
              {/* Gmail-style Header */}
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center" style={{backgroundColor: '#104F8F'}}>
                  <Send className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-base md:text-xl font-semibold" style={{color: '#104F8F'}}>Send a Message</h2>
              </div>
              {/* Success Message */}
              {formSent && (
                <div className="mt-2 p-2 rounded-lg bg-green-50 text-green-700 text-center font-medium border border-green-200 text-xs md:text-sm">
                  ✓ Message prepared successfully! Please check your email client to send.
                </div>
              )}
              {/* Gmail-style Form */}
              <form
                className="space-y-2 md:space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const name = formData.get('name') as string;
                  const email = formData.get('email') as string;
                  const subject = formData.get('subject') as string;
                  const message = formData.get('message') as string;
                  const emailBody = `Hello Hasib,\n\nMy name is ${name}.\n\n${message}\n\nBest regards,\n${name}\nEmail: ${email}`;
                  const mailtoLink = `mailto:hasibahmed.ig@gmail.com?subject=${encodeURIComponent(subject || 'Contact from Portfolio')}&body=${encodeURIComponent(emailBody)}`;
                  window.location.href = mailtoLink;
                  (e.target as HTMLFormElement).reset();
                  setFormSent(true);
                  setTimeout(() => setFormSent(false), 8000);
                }}
              >
                {/* To Field (Read-only) */}
                <div className="flex items-center border-b pb-2 border-[#B7C9E2]/40">
                  <label className="text-xs md:text-sm font-medium w-14 md:w-16" style={{color: '#104F8F'}}>To:</label>
                  <div className="flex-1 px-2 py-1 rounded-md text-xs md:text-sm text-white" style={{backgroundColor: '#104F8F'}}>
                    hasibahmed.ig@gmail.com
                  </div>
                </div>
                {/* From Field */}
                <div className="flex items-center border-b pb-2 border-[#B7C9E2]/40">
                  <label htmlFor="email" className="text-xs md:text-sm font-medium w-14 md:w-16" style={{color: '#104F8F'}}>From:</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="flex-1 px-2 py-1 border-0 focus:ring-0 focus:outline-none text-xs md:text-sm bg-transparent"
                    style={{color: '#104F8F'}}
                    placeholder="Enter Your Email"
                    required
                  />
                </div>
                {/* Name Field */}
                <div className="flex items-center border-b pb-2 border-[#B7C9E2]/40">
                  <label htmlFor="name" className="text-xs md:text-sm font-medium w-14 md:w-16" style={{color: '#104F8F'}}>Name:</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="flex-1 px-2 py-1 border-0 focus:ring-0 focus:outline-none text-xs md:text-sm bg-transparent"
                    style={{color: '#104F8F'}}
                    placeholder="Enter Your Name"
                    required
                  />
                </div>
                {/* Subject Field */}
                <div className="flex items-center border-b pb-2 border-[#B7C9E2]/40">
                  <label htmlFor="subject" className="text-xs md:text-sm font-medium w-14 md:w-16" style={{color: '#104F8F'}}>Subject:</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="flex-1 px-2 py-1 border-0 focus:ring-0 focus:outline-none text-xs md:text-sm bg-transparent"
                    style={{color: '#104F8F'}}
                    placeholder="Project Discussion"
                    required
                  />
                </div>
                {/* Message Field */}
                <div className="mt-2">
                  <textarea
                    id="message"
                    name="message"
                    rows={10}
                    className="w-full px-4 py-4 border-0 focus:ring-0 focus:outline-none text-xs md:text-sm bg-transparent resize-none min-h-[160px] md:min-h-[220px]"
                    style={{color: '#104F8F'}}
                    placeholder="Tell me about your project..."
                    required
                  ></textarea>
                </div>
                {/* Footer with Send Button */}
                <div className="flex justify-center pt-2 border-t border-[#B7C9E2]/40">
                  <button
                    type="submit"
                    className="px-4 md:px-6 py-1.5 md:py-2 text-white rounded-lg font-medium transition-all duration-200 hover:opacity-90 hover:shadow-lg flex items-center gap-2 cursor-pointer w-full md:w-auto justify-center text-xs md:text-sm"
                    style={{backgroundColor: '#104F8F'}}>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-10 md:mt-16">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-6 md:mb-10 tracking-tight" style={{color: '#104F8F'}}>
              <span className="inline-block" style={{color: '#104F8F'}}>Frequently Asked Questions</span>
            </h2>
            <div className="max-w-4xl mx-auto space-y-3 md:space-y-5">
              {faqData.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFAQIndex === index}
                  onToggle={() => handleFAQToggle(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
