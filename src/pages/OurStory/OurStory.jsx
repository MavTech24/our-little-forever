
import { motion } from 'framer-motion'
import { Heart, Sparkles, Flower2 } from 'lucide-react'
import PageNavigation from '../../components/common/PageNavigation'

const chapters = [
  {
    number: '01',
    title: 'The Beginning',
    subtitle: 'Every beautiful story starts somewhere.',
    description:
      'There was a time when we were simply two people living our separate lives. Then, somehow, our paths crossed, and something beautiful began to take shape.',
    icon: Heart,
  },
  {
    number: '02',
    title: 'The Little Things',
    subtitle: 'The moments that mean more than words.',
    description:
      'The conversations, the laughter, the little things you do without even realizing how much they mean to me. These are the moments I never want to take for granted.',
    icon: Flower2,
  },
  {
    number: '03',
    title: 'Still Becoming',
    subtitle: 'Our favourite chapters are yet to come.',
    description:
      'Our story is still being written. There are places to discover, memories to create, lessons to learn and countless reasons to keep choosing each other.',
    icon: Sparkles,
  },
]

function OurStory() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-ivory px-5 pb-40 pt-12 text-charcoal sm:px-8">

      <div className="mx-auto max-w-3xl">

        {/* Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-deep-rose">
            A story written by two hearts
          </p>

          <h1 className="font-display text-5xl leading-tight sm:text-7xl">
            Every story has
            <span className="block italic text-deep-rose">
              its own magic.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-charcoal/65">
            And this one is ours. Not a perfect story, not a
            story without challenges, but one I am grateful
            to be living with you.
          </p>

          <div className="mt-9 flex justify-center">
            <Heart
              size={22}
              className="fill-rose text-rose"
            />
          </div>
        </motion.section>

        {/* Main story quotation */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-16 overflow-hidden rounded-2xl bg-[#342A2D] px-7 py-12 text-center text-ivory sm:px-12 sm:py-16"
        >
          <Sparkles
            size={25}
            className="mx-auto mb-7 text-rose"
          />

          <p className="font-display text-3xl italic leading-relaxed sm:text-4xl">
            "Some people come into your life and quietly
            become your favourite part of it."
          </p>

          <p className="mt-8 text-xs uppercase tracking-[0.25em] text-ivory/50">
            And you became mine.
          </p>

          <Heart
            size={90}
            className="absolute -bottom-7 -right-5 rotate-12 text-white/5"
          />
        </motion.section>

        {/* Story chapters */}
        <section className="mt-20">

          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-deep-rose">
              A few pages of us
            </p>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              The chapters <span className="italic text-deep-rose">of us.</span>
            </h2>
          </div>

          <div className="space-y-12">
            {chapters.map((chapter, index) => {
              const Icon = chapter.icon

              return (
                <motion.article
                  key={chapter.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="relative border-l border-rose-gold/40 pl-6 sm:pl-9"
                >
                  <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-ivory bg-deep-rose" />

                  <div className="flex items-center gap-3">
                    <span className="font-display text-xl italic text-deep-rose/70">
                      {chapter.number}
                    </span>

                    <Icon size={18} className="text-deep-rose" />
                  </div>

                  <h3 className="mt-5 font-display text-3xl sm:text-4xl">
                    {chapter.title}
                  </h3>

                  <p className="mt-3 font-display text-lg italic text-deep-rose">
                    {chapter.subtitle}
                  </p>

                  <p className="mt-5 text-base leading-8 text-charcoal/65">
                    {chapter.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </section>

        {/* Closing message */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-2xl border border-rose-gold/25 bg-white/50 px-6 py-12 text-center sm:px-10"
        >
          <Flower2
            size={27}
            className="mx-auto text-deep-rose"
          />

          <h2 className="mt-6 font-display text-3xl italic sm:text-4xl">
            This is only the beginning.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-charcoal/65">
            I don't know every page life has waiting for us.
            But I know that I want to keep making beautiful
            memories with you, one chapter at a time.
          </p>

          <p className="mt-7 font-display text-xl italic text-deep-rose">
            Always, yours.
          </p>
        </motion.section>

        {/* Bottom navigation */}
        <PageNavigation
          previous={{ path: '/home', label: 'Home' }}
          next={{ path: '/letters', label: 'Our Letters' }}
        />

      </div>
    </main>
  )
}

export default OurStory
