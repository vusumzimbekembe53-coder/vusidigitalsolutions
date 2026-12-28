
import { useEffect, useState } from 'react'
import {
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'

import meImage from './assets/me.jpg'
import heroImage from './assets/hero.jpeg'
import Portfolio from './Components/Portfolio'

const WHATSAPP_NUMBER = '27699303923'

const createWhatsAppLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

const WHATSAPP_LINK = createWhatsAppLink(
  'Hi Vusi! I have a question about your website development services.'
)

const navigation = [
  { name: 'Home', path: 'home' },
  { name: 'The Challenge', path: 'challenge' },
  { name: 'Our Approach', path: 'approach' },
  { name: 'How It Works', path: 'process' },
  { name: 'Portfolio', path: 'portfolio' },
  { name: 'Our Purpose', path: 'purpose' },
]

// Consistent CTA styling. No global button styles needed.
const primaryCTA = {
  backgroundColor: '#123B32',
  color: '#FFFFFF',
  border: '1px solid #123B32',
}

const secondaryCTA = {
  backgroundColor: 'transparent',
  color: '#123B32',
  border: '1px solid #123B32',
}

const goldCTA = {
  backgroundColor: '#B5A477',
  color: '#123B32',
  border: '1px solid #B5A477',
}

const heroImages = [
  { src: meImage, alt: 'Vusumzi, founder of Vusi Digital Solutions' },
  { src: heroImage, alt: 'Digital creativity and website development' },
]

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.87 11.87 0 0 0 12.06 0C5.48 0 .13 5.35.13 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.93-5.35 11.93-11.93a11.86 11.86 0 0 0-3.48-8.43ZM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.92-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.94 9.92Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.3 1.27.49 1.7.62.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  )
}


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
  { name: 'Home', path: 'home' },
  { name: 'The Challenge', path: 'challenge' },
  { name: 'Our Approach', path: 'approach' },
  { name: 'How It Works', path: 'process' },
  { name: 'Portfolio', path: 'portfolio' },
  { name: 'Our Purpose', path: 'purpose' },
]

  const handleNavigation = (sectionId) => {
    setMenuOpen(false)

    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`
      return
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    window.history.replaceState(null, '', `/#${sectionId}`)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#E7E9E2] bg-[#F9FAF6]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavigation('home')}
          className="group flex items-center gap-3 text-left"
          aria-label="Vusi Digital Solutions home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123B32] font-heading text-xl font-extrabold text-white transition duration-300 group-hover:bg-[#1C5143]">
            V.
          </span>

          <span>
            <span className="block font-heading text-lg font-extrabold leading-tight tracking-tight text-[#123B32]">
              Vusi Digital
            </span>
            <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A8050]">
              Solutions
            </span>
          </span>
        </button>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => handleNavigation(item.path)}
              className="relative py-2 text-sm font-semibold text-[#526158] transition-colors duration-200 hover:text-[#123B32]"
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          to="/book"
          className="hidden items-center rounded-full px-6 py-3 text-sm font-bold transition duration-300 hover:-translate-y-0.5 hover:bg-[#1C5143] lg:inline-flex"
          style={primaryCTA}
        >
          Let's Talk <span className="ml-2">↗</span>
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E8E2] text-xl font-semibold text-[#123B32] transition hover:bg-[#EDEFE8] lg:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#E7E9E2] bg-[#F9FAF6] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6">
              {navigation.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNavigation(item.path)}
                  className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#526158] transition hover:bg-[#EDEFE8] hover:text-[#123B32]"
                >
                  {item.name}
                </button>
              ))}

              <Link
                to="/book"
                onClick={() => setMenuOpen(false)}
                className="mt-3 rounded-full px-6 py-3.5 text-center text-sm font-bold transition hover:bg-[#1C5143]"
                style={primaryCTA}
              >
                Let's Talk <span className="ml-2">↗</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}



function HeroImageGrid() {
  const [activeImage, setActiveImage] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(mediaQuery.matches)

    updatePreference()
    mediaQuery.addEventListener('change', updatePreference)

    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (reducedMotion) return

    const interval = setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length)
    }, 6500)

    return () => clearInterval(interval)
  }, [reducedMotion])

  return (
    <div className="relative mx-auto w-full max-w-xl pb-8">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#E9E5D9] shadow-xl shadow-[#123B32]/10">
        <AnimatePresence initial={false}>
          <motion.img
            key={activeImage}
            src={heroImages[activeImage].src}
            alt={heroImages[activeImage].alt}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: 80, scale: 1.02 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -80 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-[#E7E9E2] bg-white px-5 py-3 shadow-lg">
        <p className="whitespace-nowrap text-xs font-semibold text-[#123B32]">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#B5A477]" />
          Turning ideas into digital experiences
        </p>
      </div>
    </div>
  )
}


function Hero() {
  return (
    <section id="home" className="overflow-hidden bg-[#F9FAF6] px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9A8050]">
            <span className="h-px w-8 bg-[#B5A477]" />
            For businesses ready to grow
          </p>

          <h1 className="font-heading text-5xl font-extrabold leading-[1.12] tracking-tight text-[#123B32] sm:text-6xl lg:text-7xl">
            Your business deserves
            <span className="mt-2 block text-[#9A8050]">
              to be seen.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#68736C] sm:text-lg">
            You've put time, passion and hard work into building your business.
            But if customers can't find you online, they could be missing out
            on what you have to offer. Let's change that with a professional
            website that helps people discover your business, trust your brand
            and take the next step.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/book"
              className="rounded-full px-8 py-4 text-center text-sm font-bold transition duration-300 hover:-translate-y-1 hover:opacity-90"
              style={primaryCTA}
            >
              Let's Grow Your Business <span className="ml-2">↗</span>
            </Link>

            <Link
              to="/portfolio"
              className="rounded-full px-8 py-4 text-center text-sm font-bold transition duration-300 hover:-translate-y-1 hover:bg-[#F0EDE3]"
              style={secondaryCTA}
            >
              See What's Possible
            </Link>
          </div>

          <div className="mt-10 border-t border-[#E4E8E2] pt-7">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 transition hover:opacity-75"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon size={21} />
              </span>

              <span>
                <span className="block text-xs text-[#77817A]">
                  Have a business idea? Let's talk.
                </span>
                <span className="mt-1 block text-sm font-bold text-[#123B32]">
                  069 930 3923 <span className="ml-1 text-[#9A8050]">↗</span>
                </span>
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="px-2 pb-8 sm:px-5 lg:px-0"
        >
          <HeroImageGrid />
        </motion.div>

      </div>
    </section>
  )
}


function BusinessChallenge() {
  const challenges = [
    {
      number: "01",
      title: "Hard to find",
      description:
        "People are searching online for products and services like yours. But without a proper online presence, your business might never enter their consideration.",
      consequence: "Potential customers discover someone else.",
    },
    {
      number: "02",
      title: "Hard to trust",
      description:
        "First impressions matter. When customers cannot easily see what you offer, your work or what your business stands for, they may hesitate to choose you.",
      consequence: "You lose the chance to make a strong first impression.",
    },
    {
      number: "03",
      title: "Hard to reach",
      description:
        "When customers have to search through posts, send multiple messages or struggle to find information, taking the next step becomes harder than it should be.",
      consequence: "Interested customers may walk away.",
    },
  ]

  return (
    <section id="challenge" className="bg-white px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9A8050]">
            <span className="h-px w-8 bg-[#B5A477]" />
            The challenge
          </p>

          <h2 className="font-heading text-4xl font-extrabold leading-tight text-[#123B32] sm:text-5xl lg:text-6xl">
            Having a great business
            <span className="block text-[#9A8050]">
              is only the beginning.
            </span>
          </h2>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#68736C] sm:text-lg">
            You know the value of what you offer. You've put in the work.
            But in a world where people turn to the internet to find their
            next purchase or service, being good at what you do isn't always
            enough. People need a way to find you, understand you and choose you.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="group rounded-2xl border border-[#E4E8E2] bg-[#F9FAF6] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#B5A477] sm:p-9"
            >
              <span className="font-heading text-sm font-bold tracking-widest text-[#B5A477]">
                {challenge.number}
              </span>

              <h3 className="mt-8 font-heading text-2xl font-extrabold text-[#123B32]">
                {challenge.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#68736C]">
                {challenge.description}
              </p>

              <div className="mt-8 border-t border-[#E4E8E2] pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#9A8050]">
                  What's at stake
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-[#123B32]">
                  {challenge.consequence}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col gap-4 border-l-2 border-[#B5A477] pl-6 sm:pl-8"
        >
          <p className="font-heading text-xl font-bold leading-relaxed text-[#123B32] sm:text-2xl">
            Your business shouldn't have to stay hidden while the world moves online.
          </p>
          <p className="text-sm leading-7 text-[#68736C]">
            And that's where a well-built digital presence can make a difference.
          </p>
        </motion.div>

      </div>
    </section>
  )
}


function BrandGuide() {
  return (
    <section id="approach" className="overflow-hidden bg-[#F5F2E9] px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9A8050]">
            <span className="h-px w-8 bg-[#B5A477]" />
            Your digital partner
          </p>

          <h2 className="font-heading text-4xl font-extrabold leading-tight text-[#123B32] sm:text-5xl lg:text-6xl">
            You bring the vision.
            <span className="block text-[#9A8050]">
              I'll help build it.
            </span>
          </h2>

          <p className="mt-7 text-base leading-8 text-[#68736C] sm:text-lg">
            Building a business takes courage, commitment and countless hours
            of hard work. The last thing you need is a complicated process
            when it's time to take your business online.
          </p>

          <p className="mt-5 text-base leading-8 text-[#68736C] sm:text-lg">
            At Vusi Digital Solutions, I work with you to understand your
            vision, your customers and your goals. Then I turn that
            understanding into a website designed around what your business
            actually needs.
          </p>

          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:opacity-90"
              style={primaryCTA}
            >
              Get to Know Me <span>↗</span>
            </Link>

            <p className="text-sm font-semibold text-[#123B32]">
              Personal attention. Practical solutions.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full border border-[#B5A477]/40" />

          <div className="relative rounded-3xl bg-[#123B32] p-8 sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8C99F]">
              What you can expect
            </p>

            <div className="mt-9 space-y-8">
              <div>
                <h3 className="font-heading text-xl font-bold text-white">
                  Someone who listens
                </h3>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  Your business is unique. Your website should reflect that.
                </p>
              </div>

              <div className="border-t border-white/15 pt-7">
                <h3 className="font-heading text-xl font-bold text-white">
                  Solutions built around you
                </h3>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  No unnecessary complications. Just the features your
                  business needs to serve its customers.
                </p>
              </div>

              <div className="border-t border-white/15 pt-7">
                <h3 className="font-heading text-xl font-bold text-white">
                  A partner throughout the process
                </h3>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  From the first conversation to launching your website,
                  you'll know what we're working towards.
                </p>
              </div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="font-heading text-lg font-bold text-[#D8C99F]">
                Your vision. Your business. Your next chapter.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}


function CustomerJourney() {
  const steps = [
    {
      number: "01",
      title: "Discover",
      subtitle: "First, we understand your vision.",
      description:
        "We start with a conversation about your business, your customers and your goals. I'll learn what makes your business different and what you need your website to achieve.",
      outcome: "A clear direction for your website.",
      icon: "✳",
    },
    {
      number: "02",
      title: "Build",
      subtitle: "Then, we bring your vision to life.",
      description:
        "I'll design and develop a website that reflects your brand and gives your customers an easy way to explore your products, services and business.",
      outcome: "A website designed around your needs.",
      icon: "⌘",
    },
    {
      number: "03",
      title: "Launch",
      subtitle: "Finally, it's time to be seen.",
      description:
        "Once everything is ready and approved, we launch your website so customers can discover your business, explore what you offer and get in touch.",
      outcome: "Your business has a place online.",
      icon: "↗",
    },
  ]

  return (
    <section id="process" className="bg-[#F9FAF6] px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-5 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9A8050]">
            <span className="h-px w-8 bg-[#B5A477]" />
            A simple journey
            <span className="h-px w-8 bg-[#B5A477]" />
          </p>

          <h2 className="font-heading text-4xl font-extrabold leading-tight text-[#123B32] sm:text-5xl lg:text-6xl">
            From your idea
            <span className="block text-[#9A8050]">
              to your online presence.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#68736C] sm:text-lg">
            Getting your business online shouldn't feel complicated.
            Here's how we'll work together to make it happen.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="relative flex flex-col rounded-3xl border border-[#E4E8E2] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#123B32]/5 sm:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-sm font-extrabold tracking-widest text-[#B5A477]">
                  STEP {step.number}
                </span>

                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F2E9] text-2xl text-[#123B32]">
                  {step.icon}
                </span>
              </div>

              <h3 className="mt-9 font-heading text-3xl font-extrabold text-[#123B32]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm font-bold text-[#9A8050]">
                {step.subtitle}
              </p>

              <p className="mt-5 flex-1 text-sm leading-8 text-[#68736C]">
                {step.description}
              </p>

              <div className="mt-8 rounded-2xl bg-[#F5F2E9] p-5">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#9A8050]">
                  Where this takes you
                </p>
                <p className="mt-2 text-sm font-bold text-[#123B32]">
                  {step.outcome}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#123B32] p-8 text-center sm:p-10 lg:flex-row lg:text-left"
        >
          <div>
            <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Your next chapter starts with a conversation.
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/70">
              Tell me about your business and what you'd like to achieve.
            </p>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:opacity-90"
            style={goldCTA}
          >
            Start Your Journey <span>↗</span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}



function BrandPurpose() {
  return (
    <section id="purpose" className="relative overflow-hidden bg-[#123B32] px-6 py-24 sm:py-28 lg:px-10 lg:py-36">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full border border-[#B5A477]/20" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-7 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D8C99F]">
            <span className="h-px w-8 bg-[#B5A477]" />
            More than just websites
            <span className="h-px w-8 bg-[#B5A477]" />
          </p>

          <h2 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            A better digital future
            <span className="block text-[#D8C99F]">
              starts with being seen.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-white/75 sm:text-lg">
            We believe great businesses shouldn't be limited by how many
            people know about them today. Whether you're a small business
            just getting started or an established brand ready for its
            next chapter, your ideas deserve the opportunity to reach
            further.
          </p>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/75 sm:text-lg">
            Our purpose is to help close the gap between the businesses
            people build and the opportunities the digital world can offer.
            Because when your business gets seen, new possibilities open up.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-3 rounded-full px-9 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:brightness-105"
              style={{
                backgroundColor: "#B5A477",
                color: "#123B32",
                border: "1px solid #B5A477",
              }}
            >
              Let's Build Your Future <span>↗</span>
            </Link>

            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-transparent px-9 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              style={{
                color: "#FFFFFF",
                borderColor: "rgba(255,255,255,0.4)",
                backgroundColor: "transparent",
              }}
            >
              Explore Our Work
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 grid gap-8 border-t border-white/15 pt-10 text-center sm:grid-cols-3"
        >
          <div>
            <p className="font-heading text-xl font-bold text-white">
              Opportunity
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Helping businesses reach beyond their immediate surroundings.
            </p>
          </div>

          <div>
            <p className="font-heading text-xl font-bold text-white">
              Accessibility
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Making professional digital experiences possible for businesses of different sizes.
            </p>
          </div>

          <div>
            <p className="font-heading text-xl font-bold text-white">
              Growth
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Creating better ways for customers and businesses to connect.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    budget: "",
    message: "",
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const message = `
Hi Vusi! I'd like to book a consultation.

MY DETAILS
Name: ${formData.name}
Business: ${formData.business}
Email: ${formData.email}
Phone: ${formData.phone}

PROJECT DETAILS
Service needed: ${formData.service}
Budget: ${formData.budget || "Not specified"}

PREFERRED CONSULTATION
Date: ${formData.date || "Flexible"}
Time: ${formData.time || "Flexible"}

WHAT I HAVE IN MIND
${formData.message}
    `.trim()

    const whatsappURL = `https://wa.me/27699303923?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, "_blank", "noopener,noreferrer")
  }

  const inputStyle =
    "w-full rounded-xl border border-[#E4E8E2] bg-[#F9FAF6] px-4 py-4 text-sm text-[#123B32] outline-none transition placeholder:text-[#9AA39C] focus:border-[#B5A477] focus:ring-2 focus:ring-[#B5A477]/20"

  const labelStyle =
    "mb-2 block text-sm font-bold text-[#123B32]"

  return (
    <section className="min-h-screen bg-[#F9FAF6] px-6 py-20 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9A8050]">
            <span className="h-px w-8 bg-[#B5A477]" />
            Let's start a conversation
            <span className="h-px w-8 bg-[#B5A477]" />
          </p>

          <h1 className="font-heading text-4xl font-extrabold leading-tight text-[#123B32] sm:text-5xl lg:text-6xl">
            Your next big idea
            <span className="block text-[#9A8050]">
              starts here.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#68736C] sm:text-lg">
            Tell me a little about your business and what you'd like to
            achieve. Let's explore how we can bring your vision online.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

          {/* Booking information */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#123B32] p-8 sm:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8C99F]">
                A conversation, not a commitment
              </p>

              <h2 className="mt-6 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Let's understand where you want to go.
              </h2>

              <p className="mt-6 text-sm leading-8 text-white/70">
                Whether you need a business website, an online store or
                a complete digital solution, we'll start by understanding
                your goals.
              </p>

              <div className="mt-10 space-y-7">
                <div>
                  <p className="text-sm font-bold text-[#D8C99F]">
                    01 — Tell me about your business
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    Share your idea, your industry and what you want to achieve.
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#D8C99F]">
                    02 — Let's discuss possibilities
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    We'll discuss the right website and features for your needs.
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#D8C99F]">
                    03 — Plan your next step
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    We'll talk about the project, budget and way forward.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-white/15 pt-7">
              <p className="text-xs text-white/60">
                Prefer WhatsApp?
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#D8C99F] hover:text-white"
              >
                Chat directly with me ↗
              </a>
            </div>
          </div>

          {/* Booking form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#E4E8E2] bg-white p-6 shadow-sm sm:p-10"
          >
            <div className="mb-9">
              <h2 className="font-heading text-2xl font-extrabold text-[#123B32]">
                Tell me about your project
              </h2>
              <p className="mt-2 text-sm text-[#77817A]">
                Fill in the details below to request your consultation.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className={labelStyle}>Your full name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Smith"
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Business name *</label>
                <input
                  type="text"
                  name="business"
                  value={formData.business}
                  onChange={handleChange}
                  placeholder="Your business name"
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Email address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Phone number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 071 234 5678"
                  className={inputStyle}
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelStyle}>What do you need? *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Business Website">Business Website</option>
                  <option value="WhatsApp Ordering Website">WhatsApp Ordering Website</option>
                  <option value="Full E-commerce Website">Full E-commerce Website</option>
                  <option value="School or Organisation Website">School or Organisation Website</option>
                  <option value="Portfolio Website">Portfolio Website</option>
                  <option value="Website Redesign">Website Redesign</option>
                  <option value="Other / Not Sure Yet">Other / Not Sure Yet</option>
                </select>
              </div>

              <div>
                <label className={labelStyle}>Preferred date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toLocaleDateString("en-CA")}
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Preferred time</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Flexible</option>
                  <option value="Morning (09:00 - 12:00)">Morning (09:00 - 12:00)</option>
                  <option value="Afternoon (12:00 - 15:00)">Afternoon (12:00 - 15:00)</option>
                  <option value="Late afternoon (15:00 - 17:00)">Late afternoon (15:00 - 17:00)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelStyle}>Estimated budget</label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Prefer to discuss</option>
                  <option value="Below R2,000">Below R2,000</option>
                  <option value="R2,000 - R5,000">R2,000 - R5,000</option>
                  <option value="R5,000 - R10,000">R5,000 - R10,000</option>
                  <option value="R10,000 - R20,000">R10,000 - R20,000</option>
                  <option value="R20,000+">R20,000+</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelStyle}>
                  Tell me about your vision *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="What does your business do? What would you like your website to help you achieve?"
                  className={`${inputStyle} resize-y`}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:brightness-105"
              style={{
                backgroundColor: "#123B32",
                color: "#FFFFFF",
                border: "1px solid #123B32",
              }}
            >
              Request Consultation <span>↗</span>
            </button>

            <p className="mt-4 text-center text-xs leading-6 text-[#77817A]">
              Your details will be sent to WhatsApp so we can continue the conversation.
              Your consultation is not confirmed until we agree on a date and time.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}



const packages = [
  {
    number: '01',
    name: 'Business Website',
    description: 'For businesses that need a professional online presence.',
    features: [
      'Custom-designed website',
      'Mobile-friendly layout',
      'Business information and services',
      'Contact form or WhatsApp contact',
      'Google-friendly page structure',
    ],
  },
  {
    number: '02',
    name: 'WhatsApp Ordering Website',
    description: 'For businesses that want customers to browse products and order through WhatsApp.',
    features: [
      'Product catalogue',
      'Product images and descriptions',
      'Product categories',
      'Admin product management',
      'Order enquiries sent to WhatsApp',
    ],
  },
  {
    number: '03',
    name: 'Full E-commerce Website',
    description: 'For businesses ready to sell through a complete online store.',
    features: [
      'Online product catalogue',
      'Product categories and search',
      'Shopping cart and checkout',
      'Customer accounts',
      'Order management',
      'Payment and delivery options',
    ],
  },
  {
    number: '04',
    name: 'School & Organisation Website',
    description: 'For schools and organisations that need a central place to share information.',
    features: [
      'School or organisation information',
      'Pages for news and announcements',
      'Staff and contact information',
      'Gallery and important updates',
      'Optional forms and admin features',
    ],
  },
  {
    number: '05',
    name: 'Portfolio Website',
    description: 'For professionals, creatives and individuals who want to showcase their work.',
    features: [
      'Personal or professional profile',
      'Project and work gallery',
      'Services or skills section',
      'Contact information',
      'Responsive design',
    ],
  },
  {
    number: '06',
    name: 'Website Redesign & Maintenance',
    description: 'For businesses that already have a website but need improvements or ongoing support.',
    features: [
      'Website design improvements',
      'Mobile responsiveness updates',
      'Content and image updates',
      'Bug fixes and maintenance',
      'Performance and SEO improvements',
    ],
  },
]

function Packages() {
  return (
    <section className="bg-[#F9FAF6] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9A8050]">
            <span className="h-px w-8 bg-[#B5A477]" />
            Website solutions
          </p>

          <h1 className="font-heading text-4xl font-extrabold leading-tight text-[#123B32] sm:text-5xl lg:text-6xl">
            Find the right website
            <span className="block text-[#9A8050]">for your business.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#68736C]">
            Not every business needs the same kind of website. Whether you
            want customers to find your services, browse products or shop
            online, we can discuss a solution that fits what you're trying
            to achieve.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="flex flex-col rounded-2xl border border-[#E4E8E2] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#123B32]/[0.06]"
            >
              <p className="mb-5 text-xs font-bold tracking-[0.18em] text-[#9A8050]">
                OPTION {item.number}
              </p>

              <h2 className="font-heading text-2xl font-bold text-[#123B32]">
                {item.name}
              </h2>

              <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#68736C]">
                {item.description}
              </p>

              <div className="my-6 border-t border-[#EAEDE8] pt-6">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[#9A8050]">
                  What can be included
                </p>

                <ul className="space-y-3">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-sm text-[#526158]"
                    >
                      <span className="font-bold text-[#9A8050]">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto border-t border-[#EAEDE8] pt-6">
                <p className="mb-4 text-sm font-semibold text-[#123B32]">
                  Pricing depends on the features and requirements of your project.
                </p>

                <a
                  href={createWhatsAppLink(
                    `Hi Vusi! I'm interested in your ${item.name} package. Please tell me more.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition hover:opacity-90"
                  style={primaryCTA}
                >
                  Request a quote <span>↗</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-[#F0EDE3] p-7 sm:p-9">
          <h2 className="font-heading text-2xl font-bold text-[#123B32]">
            Not sure what your business needs?
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#526158]">
            Tell me what your business does and what you want your website
            to achieve. I'll help you work out which option makes the most
            sense.
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-bold transition hover:opacity-90"
            style={primaryCTA}
          >
            <WhatsAppIcon size={18} />
            Discuss your project
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0B2922] px-6 pb-8 pt-16 text-[#F5F2E9] lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr]">

        {/* Brand */}
        <div>
          <a
            href="/#home"
            className="inline-block font-heading text-3xl font-extrabold tracking-tight text-white transition hover:opacity-80"
          >
            Vusi<span className="text-[#B5A477]">.</span>
          </a>

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            Helping businesses build their digital presence through modern,
            practical and professional website solutions.
          </p>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#B5A477]">
            Your business deserves to be seen.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 font-heading text-lg font-bold text-white">
            Explore
          </h3>

          <div className="flex flex-col items-start gap-4">
            {navigation.map((item) => (
              <a
                key={item.path}
                href={`/#${item.path}`}
                className="text-sm text-white/65 transition-colors duration-200 hover:translate-x-1 hover:text-[#D8C99F]"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 font-heading text-lg font-bold text-white">
            Let's Work Together
          </h3>

          <p className="mb-6 max-w-xs text-sm leading-7 text-white/65">
            Have an idea for your business? Let's discuss how we can bring it
            online.
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-5 inline-flex items-center gap-3 text-sm font-semibold text-white transition hover:text-[#D8C99F]"
          >
            <WhatsAppIcon size={19} />
            069 930 3923
          </a>

          <div>
            <Link
              to="/book"
              className="inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:brightness-105"
              style={goldCTA}
            >
              Book a Project <span>↗</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-white/45">
          © {new Date().getFullYear()} Vusi Digital Solutions. All rights reserved.
        </p>

        <a
          href="/#home"
          className="text-xs font-semibold text-white/50 transition hover:text-[#D8C99F]"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

function PagePlaceholder({ title, description }) {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#F9FAF6] px-6 py-20 text-center">
      <div>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#9A8050]">
          Vusi Digital Solutions
        </p>

        <h1 className="mb-5 font-heading text-4xl font-extrabold text-[#123B32]">
          {title}
        </h1>

        <p className="mx-auto max-w-xl leading-7 text-[#526158]">
          {description}
        </p>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 font-bold transition hover:opacity-90"
          style={primaryCTA}
        >
          <WhatsAppIcon size={18} />
          Ask me a question
        </a>
      </div>
    </section>
  )
}


function Home() {
  return (
    <>
      <Hero />
      <BusinessChallenge />
      <BrandGuide />
      <CustomerJourney />
      <Portfolio />
      <BrandPurpose />
    </>
  )
}


function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[#F9FAF6]">
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />

            <Route
              path="/about"
              element={
                <PagePlaceholder
                  title="About Me"
                  description="Discover the person and passion behind Vusi Digital Solutions."
                />
              }
            />

            <Route
              path="/services"
              element={
                <PagePlaceholder
                  title="My Services"
                  description="Explore my website development and digital services."
                />
              }
            />

            <Route path="/packages" element={<Packages />} />
            <Route path="/portfolio" element={<Portfolio />} />

            <Route
              path="/contact"
              element={
                <PagePlaceholder
                  title="Get In Touch"
                  description="Let's discuss your next digital project."
                />
              }
            />

            <Route path="/book" element={<Booking />} />

            <Route
              path="/consultation"
              element={
                <PagePlaceholder
                  title="Book a Consultation"
                  description="Schedule a conversation about your next project."
                />
              }
            />

            <Route
              path="*"
              element={
                <PagePlaceholder
                  title="Page Not Found"
                  description="Sorry, the page you are looking for does not exist."
                />
              }
            />
          </Routes>
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  )
}

export default App
