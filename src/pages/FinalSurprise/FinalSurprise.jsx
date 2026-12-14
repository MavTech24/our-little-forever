
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MailOpen, Sparkles, Flower2 } from 'lucide-react'
import PageNavigation from '../../components/common/PageNavigation'

function FinalSurprise() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-ivory px-5 pb-40 pt-16 text-charcoal sm:px-8">
      <div className="mx-auto max-w-3xl">

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="mb-6 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blush">
              <Heart className="fill-deep-rose text-deep-rose" size={25} />
            </div>
          </div>

          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-deep-rose">
            Before you go...
          </p>

          <h1 className="font-display text-4xl leading-tight sm:text-6xl">
            One last thing,
            <br />
            <span className="italic text-deep-rose">my love.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base leading-8 text-charcoal/65">
            I saved something special for the very end.
            Take a little moment, and open it when you're ready.
          </p>
        </motion.header>

        <div className="mt-16 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                className="w-full max-w-sm text-center"
              >
                <motion.button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.97 }}
                  className="group mx-auto flex w-full flex-col items-center"
                >
                  <div className="relative flex aspect-[1.35/1] w-full items-center justify-center overflow-hidden rounded-2xl border border-rose-gold/30 bg-[#F3DDE0] shadow-xl shadow-rose/10">
                    <div className="absolute inset-x-0 top-0 h-1/2 border-b border-rose-gold/20 bg-[#EBCBD1]" />

                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-ivory shadow-md transition-transform duration-300 group-hover:scale-110">
                      <Heart className="fill-deep-rose text-deep-rose" size={27} />
                    </div>

                    <div className="absolute bottom-5 left-0 right-0">
                      <p className="font-display text-xl italic text-deep-rose">
                        Just for you
                      </p>
                    </div>

                    <div className="absolute right-4 top-4 text-deep-rose/50">
                      <Sparkles size={18} />
                    </div>
                  </div>

                  <div className="mt-7 flex items-center gap-2 text-deep-rose">
                    <MailOpen size={18} />
                    <span className="text-sm font-medium">
                      Tap to open your letter
                    </span>
                  </div>
                </motion.button>
              </motion.div>
            ) : (
              <motion.article
                key="letter"
                initial={{ opacity: 0, y: 25, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="w-full rounded-[2rem] border border-rose-gold/25 bg-white/80 px-6 py-9 shadow-xl shadow-rose/10 sm:px-12 sm:py-12"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.25em] text-deep-rose">
                    A letter from my heart
                  </span>
                  <Heart size={20} className="fill-rose text-rose" />
                </div>

                <h2 className="font-display text-3xl italic text-deep-rose sm:text-4xl">
                  My favourite person,
                </h2>

                <div className="mt-8 space-y-6 text-[15px] leading-8 text-charcoal/80 sm:text-base">
                  <p>
                    If you've made it all the way here, I hope you've felt
                    even a little of the love I wanted to put into every
                    part of this little world.
                  </p>

                  <p>
                    I know a website cannot hold every feeling in my heart,
                    and no collection of words could ever explain everything
                    you mean to me. But I wanted to create something you could
                    return to whenever you need a reminder.
                  </p>

                  <p>
                    On the beautiful days, I hope this makes you smile.
                    On the difficult days, I hope it reminds you that you
                    are loved, appreciated and worth choosing.
                  </p>

                  <p>
                    I don't promise that every day will be perfect.
                    I promise to keep learning, keep growing and keep making
                    room for the beautiful things we are yet to experience
                    together.
                  </p>

                  <p>
                    Thank you for being you. Thank you for being part of my
                    life. And thank you for giving my heart another reason
                    to believe in something beautiful.
                  </p>
                </div>

                <div className="my-10 flex items-center justify-center gap-3 text-rose/70">
                  <span className="h-px w-12 bg-rose/30" />
                  <Heart size={17} className="fill-rose text-rose" />
                  <span className="h-px w-12 bg-rose/30" />
                </div>

                <div className="text-center">
                  <p className="font-display text-2xl italic leading-relaxed text-deep-rose sm:text-3xl">
                    If I had to choose all over again,
                    <br />
                    my heart would still find you.
                  </p>

                  <div className="mt-9">
                    <p className="text-sm text-charcoal/55">
                      With all my love,
                    </p>
                    <p className="mt-2 font-display text-3xl italic text-charcoal">
                      Marvellous.
                    </p>
                    <p className="mt-2 text-sm text-deep-rose">
                      Yours, with love. ❤️
                    </p>
                  </div>
                </div>

                <div className="mt-10 flex justify-center">
                  <Flower2 size={23} className="text-rose/70" />
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 text-center font-display text-lg italic text-deep-rose"
            >
              This little world will always have a place for you. ❤️
            </motion.p>
          )}
        </AnimatePresence>

        <footer className="mt-16 pb-6 text-center">
          <p className="text-xs tracking-wide text-charcoal/45">
            Our Little Forever
          </p>
          <p className="mt-2 font-display text-lg italic text-deep-rose">
            Made with love, by Marvellous.
          </p>
        </footer>

      </div>

      <PageNavigation
        previous={{ path: '/soundtrack', label: 'Our Soundtrack' }}
        next={null}
      />
    </main>
  )
}

export default FinalSurprise
