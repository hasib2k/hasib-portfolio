import { Metadata } from 'next'
import { Mail, Phone, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Hire Me - Hasib Ahmed',
  description: 'Hire Hasib Ahmed for Python/Pytest automation, comprehensive testing strategies, manual testing, API testing, and React/Next.js development.'
}

export default function HireMe() {
  return (
    <div className="min-h-screen pt-20" style={{background: 'linear-gradient(135deg, #F5F6F7 0%, #B7C9E2 100%)'}}>
      <div className="container mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{color: '#104F8F'}}>
            Let&apos;s Work Together
          </h1>
          <div className="w-24 h-1 mx-auto mb-6" style={{backgroundColor: '#104F8F'}}></div>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{color: '#104F8F'}}>
            I&apos;m available for QA automation projects, manual testing initiatives, API testing solutions, 
            and React/Next.js frontend development. Let&apos;s discuss how my Python/Pytest expertise and 
            comprehensive testing approach can ensure your project&apos;s success.
          </p>
        </div>

  {/* CTA Card - moved to bottom, just above footer */}

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Services Section */}
            <div className="space-y-8">
              <div
                className="rounded-2xl p-5 border border-[#B7C9E2]/60 bg-white/30 bg-clip-padding backdrop-blur-lg shadow-xl relative overflow-hidden"
                style={{ boxShadow: '0 8px 32px 0 rgba(16, 79, 143, 0.10)', borderColor: '#B7C9E2', background: 'linear-gradient(120deg, rgba(183,201,226,0.12) 0%, rgba(255,255,255,0.18) 100%)' }}
              >
                <div className="absolute inset-0 pointer-events-none" style={{
                  background: 'linear-gradient(120deg, rgba(183,201,226,0.12) 0%, rgba(255,255,255,0.18) 100%)',
                  zIndex: 0
                }} />
                <div className="relative z-10">
                  <h2 className="text-xl font-bold mb-2 tracking-wide" style={{color: '#104F8F', letterSpacing: '0.01em'}}>Services I Offer</h2>
                  <p className="text-sm mb-2 leading-snug" style={{color: '#104F8F'}}>
                    Specializing in Python/Pytest automation, comprehensive testing strategies, and modern React/Next.js development.
                  </p>
                </div>
              </div>
              
              <div className="grid gap-6">

                <div className="border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl rounded-2xl p-3 flex items-start gap-3 min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <span className="text-white font-bold text-base">PY</span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-0.5" style={{color: '#104F8F'}}>Python Test Automation</h3>
                    <p className="text-xs leading-tight" style={{color: '#104F8F'}}>Advanced Pytest frameworks and Python automation solutions</p>
                  </div>
                </div>


                <div className="border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl rounded-2xl p-3 flex items-start gap-3 min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <span className="text-white font-bold text-base">QA</span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-0.5" style={{color: '#104F8F'}}>Manual & API Testing</h3>
                    <p className="text-xs leading-tight" style={{color: '#104F8F'}}>Comprehensive manual testing strategies and API validation</p>
                  </div>
                </div>


                <div className="border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl rounded-2xl p-3 flex items-start gap-3 min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <span className="text-white font-bold text-base">RX</span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-0.5" style={{color: '#104F8F'}}>React & Next.js Development</h3>
                    <p className="text-xs leading-tight" style={{color: '#104F8F'}}>Modern frontend applications with React and Next.js</p>
                  </div>
                </div>


                <div className="border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl rounded-2xl p-3 flex items-start gap-3 min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <span className="text-white font-bold text-base">TC</span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-0.5" style={{color: '#104F8F'}}>Test Strategy & Consulting</h3>
                    <p className="text-xs leading-tight" style={{color: '#104F8F'}}>Quality assurance consulting and test strategy development</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Section */}
            <div className="space-y-8">
              <div
                className="rounded-2xl p-5 border border-[#B7C9E2]/60 bg-white/30 bg-clip-padding backdrop-blur-lg shadow-xl relative overflow-hidden"
                style={{ boxShadow: '0 8px 32px 0 rgba(16, 79, 143, 0.10)', borderColor: '#B7C9E2' }}
              >
                <div className="absolute inset-0 pointer-events-none" style={{
                  background: 'linear-gradient(120deg, rgba(183,201,226,0.12) 0%, rgba(255,255,255,0.18) 100%)',
                  zIndex: 0
                }} />
                <div className="relative z-10">
                  <h2 className="text-xl font-bold mb-2 tracking-wide" style={{color: '#104F8F', letterSpacing: '0.01em'}}>Get In Touch</h2>
                  <p className="text-sm mb-2 leading-snug" style={{color: '#104F8F'}}>
                    Ready to start your project? Choose the best way to reach out and connect with me.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <a 
                  href="mailto:hasibahmed.ig@gmail.com"
                  className="flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 group border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden"
                  style={{borderColor: '#B7C9E2'}}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-semibold mb-0.5 tracking-wide" style={{color: '#104F8F'}}>Email</p>
                    <p className="text-sm font-medium leading-tight" style={{color: '#104F8F'}}>hasibahmed.ig@gmail.com</p>
                    <div className="my-1 h-px w-8 bg-[#B7C9E2]/40 rounded-full" />
                    <p className="text-xs italic" style={{color: '#104F8F', opacity: 0.8}}>Best for detailed discussions</p>
                  </div>
                </a>
                
                <a 
                  href="tel:+8801706776711"
                  className="flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 group border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden"
                  style={{borderColor: '#B7C9E2'}}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-semibold mb-0.5 tracking-wide" style={{color: '#104F8F'}}>Phone</p>
                    <p className="text-sm font-medium leading-tight" style={{color: '#104F8F'}}>+880 170 6776 711</p>
                    <div className="my-1 h-px w-8 bg-[#B7C9E2]/40 rounded-full" />
                    <p className="text-xs italic" style={{color: '#104F8F', opacity: 0.8}}>For quick consultations</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 p-3 rounded-2xl border border-[#B7C9E2]/60 bg-gradient-to-br from-white/40 via-[#B7C9E2]/10 to-white/10 shadow-xl min-h-[56px] ring-1 ring-[#B7C9E2]/20 relative overflow-hidden">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-semibold mb-0.5 tracking-wide" style={{color: '#104F8F'}}>Location</p>
                    <p className="text-sm font-medium leading-tight" style={{color: '#104F8F'}}>Remote Worldwide</p>
                    <div className="my-1 h-px w-8 bg-[#B7C9E2]/40 rounded-full" />
                    <p className="text-xs italic" style={{color: '#104F8F', opacity: 0.8}}>Available across time zones</p>
                  </div>
                </div>
              </div>
              
              {/* Availability Card */}
              <div className="rounded-xl px-4 py-3 border border-[#B7C9E2]/60 bg-white/40 shadow-md flex items-center gap-4 min-h-[48px] mt-2" style={{borderColor: '#B7C9E2'}}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center bg-gradient-to-br from-[#104F8F] via-[#B7C9E2] to-[#104F8F]/80 shadow" >
                  <span className="block w-2.5 h-2.5 rounded-full bg-white/90"></span>
                </div>
                <div>
                  <span className="text-base font-semibold tracking-wide" style={{color: '#104F8F'}}>Current Availability</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#B7C9E2]/30 text-[#104F8F] border border-[#B7C9E2]/40">Open to new projects</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#B7C9E2]/30 text-[#104F8F] border border-[#B7C9E2]/40">Can start immediately</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#B7C9E2]/30 text-[#104F8F] border border-[#B7C9E2]/40">Long-term partnerships welcome</span>
                  </div>
                </div>
              </div>

              {/* ...existing code... */}
            </div>
          </div>
        </div>
                </div>

        {/* CTA Section - Centered CTA Card */}
        <div className="flex justify-center items-center w-full py-10 md:py-16 mt-8 md:mt-12">
          <div className="relative overflow-hidden rounded-2xl p-4 md:p-8 border border-[#B7C9E2]/60 bg-clip-padding backdrop-blur-lg shadow-xl mx-auto w-full max-w-xs sm:max-w-sm md:max-w-lg" style={{ boxShadow: '0 8px 32px 0 rgba(16, 79, 143, 0.10)', borderColor: '#B7C9E2', background: 'linear-gradient(120deg, rgba(183,201,226,0.12) 0%, rgba(255,255,255,0.18) 100%)' }}>
            <div className="absolute inset-0 pointer-events-none" style={{
              background: 'linear-gradient(120deg, rgba(183,201,226,0.12) 0%, rgba(255,255,255,0.18) 100%)',
              zIndex: 0
            }} />
            <div className="relative z-10 text-center">
              <h2 className="text-lg md:text-2xl font-bold mb-2 md:mb-3" style={{color: '#104F8F'}}>
                Ready to Start Your Project?
              </h2>
              <p className="text-sm md:text-base mb-3 md:mb-4" style={{color: '#104F8F'}}>
                Let&apos;s discuss how I can help bring your ideas to life with clean, efficient code and modern design.
              </p>
              <a 
                href="mailto:hasibahmed.ig@gmail.com"
                className="inline-flex items-center gap-2 px-3 md:px-4 py-1 md:py-1.5 rounded-lg font-semibold text-xs md:text-sm transition-all duration-300 hover:scale-105 text-white min-h-[28px] md:min-h-[32px]"
                style={{backgroundColor: '#104F8F'}}
              >
                <Mail className="w-4 h-4" />
                Start a Conversation
              </a>
            </div>
          </div>
        </div>
      </div>
  )
}
