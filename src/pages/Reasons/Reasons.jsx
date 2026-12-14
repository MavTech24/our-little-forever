
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, Flower2 } from 'lucide-react'
import PageNavigation from '../../components/common/PageNavigation'

const reasons = [
  {
    number: '01',
    title: 'Your heart',
    message:
      'I love the person you are. The heart you carry, the kindness you show and the beautiful soul that makes you uniquely you.',
  },
  {
    number: '02',
    title: 'Your smile',
    message:
      'There is something about your smile that makes an ordinary moment feel special. I hope life always gives you reasons to wear it.',
  },
  {
    number: '03',
    title: 'The little things',
    message:
      'It is the little things about you that stay with me. The conversations, the laughter and the simple moments that become special because they involve you.',
  },
  {
    number: '04',
    title: 'The way you make me feel',
    message:
      'You remind me that love can be found in the simplest moments. Just knowing that you are part of my life means more than I can explain.',
  },
  {
    number: '05',
    title: 'Your strength',
    message:
      'I admire the person you are and the strength you carry, even on days when things are not easy. I hope you never forget how wonderful you are.',
  },
  {
    number: '06',
    title: 'Simply being you',
    message:
      'I could keep searching for the perfect words, but the truth is simple: I love you because you are you. And that is more than enough.',
  },
]

function Reasons() {
  const [selectedReason, setSelectedReason] = useState(null)

  return (
    <main className="min-h-screen overflow-x-hidden bg-ivory px-5 pb-40 pt-14 text-charcoal sm:px-8">
      <div className="mx-auto max-w-4xl">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="mb-6 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blush">
              <Heart size={25} className="fill-deep-rose text-deep-rose" />
            </div>
          </div>

          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-deep-rose">
            A little reminder
          </p>

          <h1 className="font-display text-4xl leading-tight sm:text-6xl">
            Reasons I <span className="italic text-deep-rose">love you.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-charcoal/65">
            I could write a thousand reasons, and still have more to say.
            Here are just a few. Tap each heart and let me remind you.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => {
            const isSelected = selectedReason === index

            return (
              <motion.button
                key={reason.number}
                type="button"
                onClick={() =>
                  setSelectedReason(isSelected ? null : index)
                }
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className={`rounded-3xl border p-6 text-left transition-all duration-300 ${
                  isSelected
                    ? 'border-rose/60 bg-blush shadow-lg shadow-rose/10'
                    : 'border-rose-gold/20 bg-white/70 hover:border-rose/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-deep-rose">
                    {reason.number}
                  </span>

                  <Heart
                    size={21}
                    className={`transition-all duration-300 ${
                      isSelected
                        ? 'scale-110 fill-deep-rose text-deep-rose'
                        : 'text-rose'
                    }`}
                  />
                </div>

                <h2 className="mt-6 font-display text-2xl">
                  {reason.title}
                </h2>

                <p className="mt-2 text-sm text-deep-rose">
                  {isSelected ? 'A little something from my heart' : 'Tap to discover'}
                </p>

                <AnimatePresence>
                  {isSelected && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, y: 8 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: 8 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden pt-5 text-sm leading-7 text-charcoal/75"
                    >
                      {reason.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 rounded-[2rem] bg-[#342A2D] px-7 py-10 text-center text-ivory sm:px-12"
        >
          <Flower2
            size={25}
            className="mx-auto mb-5 text-rose"
          />

          <p className="font-display text-2xl italic leading-relaxed sm:text-3xl">
            "And even after all these reasons, I still haven't found enough
            words to explain how much you mean to me."
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-rose">
            <Sparkles size={15} />
            <span className="text-xs uppercase tracking-[0.25em]">
              Always you
            </span>
            <Sparkles size={15} />
          </div>
        </motion.div>

        <footer className="mt-12 pb-6 text-center">
          <p className="font-display text-lg italic text-deep-rose">
            Made with love, by Marvellous.
          </p>
          <p className="mt-2 text-xs tracking-wide text-charcoal/45">
            For my favourite person. ❤️
          </p>
        </footer>

      </div>

      <PageNavigation
        previous={{ path: '/letters', label: 'Our Letters' }}
        next={{ path: '/soundtrack', label: 'Our Soundtrack' }}
      />
    </main>
  )
}

export default Reasons
