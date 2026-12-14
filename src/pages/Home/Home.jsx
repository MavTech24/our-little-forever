
import { motion } from 'framer-motion'
import {
  Heart,
  Flower2,
} from 'lucide-react'

import PageNavigation from '../../components/common/PageNavigation'

function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-ivory text-charcoal">

      {/* Header */}
      <header className="border-b border-charcoal/5 px-6 py-6 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="font-display text-2xl italic">
            our little forever<span className="text-deep-rose">.</span>
          </a>

          <div className="flex items-center gap-2 text-deep-rose">
            <Heart size={20} />
            <span className="text-[10px] uppercase tracking-[0.2em]">
              Always, yours
            </span>
          </div>
        </div>
      </header>

      {/* Greeting */}
      <section className="px-6 pb-12 pt-16 md:px-12 md:pb-16 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-rose" />

              <p className="text-xs uppercase tracking-[0.25em] text-deep-rose">
                A little place just for you
              </p>
            </div>

            <h1 className="font-display text-5xl leading-[1.08] tracking-tight sm:text-6xl md:text-8xl">
              Hello, my
              <span className="block italic text-deep-rose">
                favourite person.
                My Kwase.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-charcoal/70 md:text-lg">
              I wish I could be beside you right now, just to see
              that beautiful smile of yours. Until then, I made
              this little place where a part of my heart can
              always find its way to you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured note */}
      <section className="px-6 py-8 md:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-[#F1E5DB] p-8 md:p-14 lg:p-16"
          >
            <Flower2
              size={100}
              strokeWidth={0.5}
              className="absolute -right-5 -top-5 text-deep-rose/15"
            />

            <div className="relative max-w-2xl">
              <p className="mb-10 text-xs uppercase tracking-[0.3em] text-deep-rose">
                A note from Marvellous
              </p>

              <h2 className="font-display text-3xl italic leading-[1.3] md:text-5xl">
                "Of all the beautiful things life could have given me,
                meeting you is one I will always be grateful for."
              </h2>

              <div className="mt-9 flex items-center gap-3">
                <span className="h-px w-9 bg-deep-rose" />

                <span className="font-display text-lg italic text-deep-rose">
                  With all my heart.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Relationship counter */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-deep-rose">
            Every day is another reason
          </p>

          <h2 className="mt-5 font-display text-3xl md:text-5xl">
            A little time, a lifetime of meaning.
          </h2>

          <div className="mt-12">
            <p className="font-display text-7xl text-deep-rose md:text-9xl">
              ∞
            </p>

            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-charcoal/50">
              More moments to come
            </p>
          </div>

          <p className="mx-auto mt-7 max-w-md text-sm leading-8 text-charcoal/55">
            There is no number that could measure what you mean
            to me. But I look forward to counting many more
            beautiful days with you.
          </p>
        </div>
      </section>

      {/* Featured photograph */}
      <section className="bg-[#F5EDE7] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src="/images/us.jpg"
              alt="A special photograph of her"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-deep-rose">
              Little moments, big feelings
            </p>

            <h2 className="font-display text-4xl leading-tight md:text-6xl">
              Some moments deserve
              <span className="italic text-deep-rose"> forever.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-charcoal/60 md:text-base">
              One day, we'll look back at all these little moments
              and smile at how beautifully our story unfolded.
            </p>
          </motion.div>

        </div>
      </section>

      {/* Closing message */}
      <footer className="bg-[#342A2D] px-6 py-20 text-center text-ivory md:py-28">
        <Heart size={22} className="mx-auto mb-8 text-rose" />

        <h2 className="mx-auto max-w-2xl font-display text-3xl italic leading-tight md:text-5xl">
          "If I had to write my favourite story a thousand times,
          I would still find my way back to you."
        </h2>

        <p className="mt-10 text-[14px] uppercase tracking-[0.3em] text-ivory/50">
          Made with love, by Marvellous.
        </p>
      </footer>

      {/* Fixed page navigation */}
      <PageNavigation
        previous={{
          path: '/',
          label: 'Welcome',
        }}
        next={{
          path: '/our-story',
          label: 'Our Story',
        }}
      />

    </main>
  )
}

export default Home
