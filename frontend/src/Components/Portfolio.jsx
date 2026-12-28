
import { motion } from 'motion/react';

import auraImage from '../assets/aura.png';
import auraStoreImage from '../assets/aurastore.png';
import braidsImage from '../assets/braids.png';
import collegeImage from '../assets/college.png';
import focusImage from '../assets/focus.png';
import nailImage from '../assets/nail.png';
import picksImage from '../assets/picks.png';
import rondeImage from '../assets/ronde.png';
import theeImage from '../assets/thee.png';

const projects = [
  {
    number: '01',
    name: 'AURA',
    category: 'Beauty & Fashion',
    description:
      'An e-commerce website showcasing beauty and fashion products, with an online shopping experience for customers.',
    tags: ['E-commerce', 'Beauty', 'Fashion'],
    image: auraImage,
    url: 'https://aura-mu-orpin.vercel.app/',
  },
  {
    number: '02',
    name: 'Focus G',
    category: 'Clothing & Fashion',
    description:
      'A clothing brand website designed to showcase products and give the brand its own online presence.',
    tags: ['Fashion', 'Brand Website'],
    image: focusImage,
    url: 'https://focus-g-gamma.vercel.app/',
  },
  {
    number: '03',
    name: 'Vusumzi Picks',
    category: 'Furniture & Retail',
    description:
      'A furniture website concept bringing products together in a dedicated online shopping experience.',
    tags: ['Furniture', 'Online Store'],
    image: picksImage,
    url: 'https://vusumzi-picks.vercel.app/',
  },
  {
    number: '04',
    name: 'Masibambane College',
    category: 'Education',
    description:
      'A school website concept providing an online space for educational information and communication.',
    tags: ['Education', 'School Website'],
    image: collegeImage,
    url: 'https://masibambane-college.vercel.app/',
  },
  {
    number: '05',
    name: 'Theemakeratelier Store',
    category: 'Online Store',
    description:
      'An online store project giving a business its own digital storefront to present its products.',
    tags: ['E-commerce', 'Online Retail'],
    image: theeImage,
    url: 'https://theemakeratelierstore.vercel.app/',
  },
  {
    number: '06',
    name: 'Rondebult Primary School',
    category: 'Education',
    description:
      'A school website built to help parents and the school community access important school information and services.',
    tags: ['Education', 'Admissions'],
    image: rondeImage,
    url: 'https://rondebultprimaryschool.vercel.app/',
  },
  {
    number: '07',
    name: 'Braids by Rose',
    category: 'Hair & Beauty',
    description:
      'A website for a hair business, giving customers a dedicated place to explore its brand and services.',
    tags: ['Hair', 'Beauty', 'Business Website'],
    image: braidsImage,
    url: 'https://braidsby-rose.vercel.app/',
  },
  {
    number: '08',
    name: 'Aura Store',
    category: 'E-commerce',
    description:
      'An online retail project designed to showcase products and create a dedicated shopping destination.',
    tags: ['E-commerce', 'Online Store'],
    image: auraStoreImage,
    url: 'https://aurastore-gamma.vercel.app/',
  },
  {
    number: '09',
    name: 'Nailed by Naledi',
    category: 'Nails & Beauty',
    description:
      'A beauty business website giving customers a place to discover nail services and the business online.',
    tags: ['Nails', 'Beauty', 'Business Website'],
    image: nailImage,
    url: 'https://nailed-by-naledi.vercel.app/',
  },
];

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E8E2] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#B5A477]/60 hover:shadow-xl hover:shadow-[#123B32]/[0.07]"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.name} website`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#EAEDE8]"
      >
        <img
          src={project.image}
          alt={`${project.name} website preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2922]/65 via-transparent to-transparent opacity-70 transition duration-300 group-hover:opacity-90" />

        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#123B32]">
          {project.number}
        </span>

        <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4C39A] text-xl text-[#0B2922] transition duration-300 group-hover:rotate-45">
          ↗
        </span>
      </a>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9A8050]">
          {project.category}
        </p>

        <h3 className="mb-3 font-heading text-xl font-bold text-[#123B32] sm:text-2xl">
          {project.name}
        </h3>

        <p className="mb-6 flex-1 text-sm leading-7 text-[#68736C]">
          {project.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#F5F2E9] px-3 py-1.5 text-[11px] font-semibold text-[#526057]"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between border-t border-[#EAEDE8] pt-5 text-sm font-bold text-[#123B32] transition hover:text-[#9A8050]"
        >
          View live website
          <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="bg-[#F9FAF6] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#9A8050]">
              <span className="h-px w-8 bg-[#B5A477]" />
              A look at my work
            </p>

            <h2 className="font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-[#123B32] sm:text-5xl lg:text-6xl">
              Built with purpose.
              <span className="block text-[#9A8050]">
                Made for the web.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-[#68736C]">
            From online stores and clothing brands to school and beauty
            websites, here's a look at some of the projects I've built.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-start justify-between gap-7 rounded-2xl bg-[#123B32] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12"
        >
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D4C39A]">
              Your project could be next
            </p>

            <h3 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Have an idea for a website?
              <span className="block text-[#D4C39A]">
                Let's bring it to life.
              </span>
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/75">
              Tell me about your business and what you'd like to achieve
              online. Let's work out the best way to get started.
            </p>
          </div>

          <a
  href="/book"
  className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D4C39A] px-7 py-4 text-sm font-bold text-[#0B2922] transition duration-300 hover:bg-[#F5F2E9]"
>
  Let's talk about it
  <span className="text-lg">↗</span>
</a>
        </motion.div>
      </div>
    </section>
  );
}
