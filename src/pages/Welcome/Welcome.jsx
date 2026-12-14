
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Flower2, Heart, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Welcome() {
  const [entered, setEntered] = useState(false)
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-ivory overflow-hidden relative">

      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blush/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 min-h-screen flex flex-col">

        {/* Top branding */}
        <header className="px-6 md:px-12 py-7 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart size={16} className="text-deep-rose" />
            <span className="font-display italic text-charcoal text-lg">
              our little forever.
            </span>
          </div>

          <span className="text-[9px] tracking-[0.25em] uppercase text-deep-rose font-semibold">
            A story of two hearts
          </span>
        </header>

        {/* Main hero */}
        <section className="flex-1 flex items-center px-6 md:px-12 lg:px-20 py-12 md:py-16">

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

            {/* Left: Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="max-w-xl"
            >
              <div className="flex items-center gap-3 mb-7">
                <span className="w-8 h-px bg-rose" />
                <p className="text-[12px] tracking-[0.3em] uppercase text-deep-rose font-semibold">
                  A keepsake for two hearts
                </p>
              </div>

              <h1 className="font-display text-[clamp(4rem,13vw,7.5rem)] leading-[0.91] tracking-[-0.065em] text-charcoal">
                Our Little
                <span className="block italic text-deep-rose font-normal mt-2">
                  Forever.
                </span>
              </h1>

              <div className="mt-9 max-w-md">
                <p className="text-[15px] md:text-base leading-[2] text-charcoal/65">
                  Somewhere in this beautiful world, two hearts
                  found a reason to beat a little differently.
                  Somewhere between ordinary conversations,
                  unexpected smiles and moments worth keeping,
                  you became someone incredibly special.
                </p>

                <p className="font-display italic text-xl md:text-2xl text-deep-rose mt-5">
                  And somehow, my favourite story became us.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6">
                <button
                  onClick={() => setEntered(true)}
                  className="group inline-flex items-center justify-center gap-4 bg-deep-rose text-white px-7 py-4 rounded-full text-sm font-medium shadow-lg shadow-deep-rose/15 hover:bg-charcoal transition-all duration-500"
                >
                  Enter Our Little World
                  <ArrowRight
                    size={17}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <span className="text-[10px] tracking-[0.35em] uppercase text-charcoal/95">
                  Made with love, by Marvellous
                </span>
              </div>
            </motion.div>

            {/* Right: Editorial love note */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative w-full max-w-[380px] mx-auto lg:ml-auto"
            >
              <div className="absolute -inset-5 border border-rose/20 rounded-t-full rounded-b-[48%] rotate-[-5deg]" />

              <div className="relative bg-[#F3E9DF] min-h-[420px] md:min-h-[490px] p-9 md:p-12 flex flex-col justify-between shadow-[0_25px_70px_rgba(91,56,56,0.10)]">

                <div className="flex justify-between items-start">
                  <span className="text-[9px] tracking-[0.25em] uppercase text-charcoal/50">
                    A little note
                  </span>

                  <Flower2
                    size={34}
                    strokeWidth={0.8}
                    className="text-deep-rose/70"
                  />
                </div>

                <div className="py-12">
                  <h2 className="font-display text-[2.8rem] md:text-5xl leading-[1.15] tracking-[-0.04em] text-charcoal">
                    Somewhere
                    <br />
                    in this
                    <br />
                    world,
                    <br />
                    <span className="italic text-deep-rose">
                      you became
                    </span>
                    <br />
                    <span className="italic text-deep-rose">
                      home.
                    </span>
                  </h2>
                </div>

                <div className="flex justify-between items-end border-t border-charcoal/10 pt-5">
                  <span className="text-[9px] tracking-[0.2em] uppercase text-charcoal/50 max-w-[150px] leading-relaxed">
                    For my favourite person, always.
                  </span>

                  <Heart
                    size={19}
                    strokeWidth={1}
                    className="text-deep-rose"
                  />
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-5 -top-7 bg-white p-4 shadow-lg rounded-full"
              >
                <Sparkles size={19} className="text-rose" />
              </motion.div>
            </motion.div>

          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 md:px-12 py-6 flex items-center justify-center">
          <p className="text-[9px] tracking-[0.2em] uppercase text-charcoal/35 text-center">
            A little world, made for you · With all my heart
          </p>
        </footer>

      </div>

      {/* Temporary entrance experience */}
      <AnimatePresence>
        {entered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ivory flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-md text-center"
            >
              <Heart
                size={52}
                fill="#D98F9B"
                className="mx-auto text-rose mb-8"
              />

              <p className="text-[13px] tracking-[0.3em] uppercase text-deep-rose mb-5">
                Before anything else
              </p>

              <h2 className="font-display text-4xl md:text-5xl italic text-charcoal leading-tight">
                This little world has one favourite person.
              </h2>

              <p className="text-sm leading-8 text-charcoal/60 mt-6">
                And that person is you... My Kwase. Every little detail here
                was imagined with you in mind.
              </p>

              <button
                  onClick={() => navigate('/home')}
                  className="mt-9 bg-deep-rose text-white px-7 py-4 rounded-full text-sm"
                >
                  Enter my little world
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  )
}

export default Welcome