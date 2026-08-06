import React from 'react'
import { Link } from 'react-router-dom'
import { Container, SectionHeading, AccentBar } from '../components/ui/Primitives'

const NotFound = () => (
  <main className="bg-white text-black">
    <section className="flex min-h-[65vh] items-center py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-zinc-500">404</p>
          <div className="mt-3 flex justify-center">
            <SectionHeading>Page not found</SectionHeading>
          </div>
          <div className="mt-4 flex justify-center">
            <AccentBar />
          </div>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">
            The page may have moved, or the address might be incorrect. You can return home or
            continue exploring my work.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600 focus-visible:ring-offset-2"
            >
              Return home
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center rounded-full border border-black/10 px-5 py-3 text-sm font-medium text-zinc-700 transition-colors hover:border-black/40 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600 focus-visible:ring-offset-2"
            >
              View projects
            </Link>
          </div>
        </div>
      </Container>
    </section>
  </main>
)

export default NotFound
