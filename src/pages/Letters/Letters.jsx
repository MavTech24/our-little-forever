
import { motion } from 'framer-motion'
import { Heart, MailOpen, Sparkles, Feather } from 'lucide-react'
import PageNavigation from '../../components/common/PageNavigation'

const letters = [
  {
    number: '01',
    label: 'A little reminder',
    title: 'In case you forget...',
    message: `I hope you never forget how special you are to me. You are someone I am grateful for, someone whose happiness matters to me, and someone I never want to stop appreciating.

Even on ordinary days, I hope you find little reasons to smile. And whenever you need a reminder, remember that there is someone out here who thinks the world of you.`,
    signature: 'With love, always.',
  },
  {
    number: '02',
    label: 'When distance finds us',
    title: 'Even from miles away...',
    message: `Sometimes I wish distance were something I could simply fold away, just so I could be beside you whenever I wanted.

But until that moment comes, I hope my words remind you that you are never forgotten. You cross my mind in the quietest moments, and I look forward to all the times we will get to share together.`,
    signature: 'Until I see you again.',
  },
  {
    number: '03',
    label: 'A promise from my heart',
    title: 'I will keep choosing you.',
    message: `I cannot promise that every day will be perfect. But I can promise that what we share will never be something I take lightly.

I want to keep learning you, understanding you, celebrating you and finding new reasons to appreciate you.

I hope we never stop making room for each other, even as life continues to change.`,
    signature: 'Yours, with intention.',
  },
]

function Letters() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-ivory px-5 pb-40 pt-12 text-charcoal sm:px-8">

      <div className="mx-auto max-w-3xl">

        {/* Introduction */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <Feather size={17} className="text-deep-rose" />

            <p className="text-xs uppercase tracking-[0.25em] text-deep-rose">
              Words from my heart
            </p>

            <Feather size={17} className="text-deep-rose" />
          </div>

          <h1 className="font-display text-5xl leading-tight sm:text-7xl">
            Dear <span className="italic text-deep-rose">you.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-charcoal/65">
            There are things I may not always find the perfect
            moment to say. So I put some of them here, where
            you can return whenever your heart needs a little
            reminder.
          </p>
        </motion.header>

        {/* Letter introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-14 rounded-2xl bg-[#342A2D] px-7 py-10 text-center text-ivory sm:px-12 sm:py-14"
        >
          <MailOpen
            size={27}
            className="mx-auto mb-6 text-rose"
          />

          <h2 className="font-display text-3xl italic sm:text-4xl">
            Letters you can always come back to.
          </h2>

          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-ivory/65">
            Open one whenever you want. Read it slowly.
            And remember that every word comes with love.
          </p>
        </motion.div>

        {/* Letters collection */}
        <section className="mt-16 space-y-8">

          {letters.map((letter, index) => (
            <motion.article
              key={letter.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden border border-rose-gold/25 bg-[#FFFCF8] p-7 shadow-[0_8px_30px_rgba(52,42,45,0.04)] sm:p-10"
            >
              <div className="absolute right-5 top-5 text-5xl font-display italic text-blush">
                {letter.number}
              </div>

              <div className="relative">
                <div className="mb-7 flex items-center gap-2">
                  <Heart
                    size={15}
                    className="fill-rose text-rose"
                  />

                  <span className="text-xs uppercase tracking-[0.2em] text-deep-rose">
                    {letter.label}
                  </span>
                </div>

                <h2 className="max-w-[85%] font-display text-3xl leading-tight sm:text-4xl">
                  {letter.title}
                </h2>

                <div className="my-7 h-px w-14 bg-rose-gold/60" />

                <p className="whitespace-pre-line text-base leading-8 text-charcoal/75">
                  {letter.message}
                </p>

                <div className="mt-9 border-t border-rose-gold/20 pt-6">
                  <p className="font-display text-xl italic text-deep-rose">
                    {letter.signature}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}

        </section>

        {/* Closing message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Sparkles
            size={23}
            className="mx-auto text-deep-rose"
          />

          <p className="mx-auto mt-5 max-w-lg font-display text-2xl italic leading-relaxed text-deep-rose sm:text-3xl">
            Some words are written once. Some feelings are meant to be remembered forever.
          </p>
        </motion.div>

        {/* Bottom navigation */}
        <PageNavigation
          previous={{ path: '/our-story', label: 'Our Story' }}
          next={{ path: '/reasons', label: 'Reasons I Love You' }}
        />

        <footer className="mt-16 pb-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-deep-rose/60">
            Made with love, by Marvellous.
          </p>
        </footer>

      </div>
    </main>
  )
}

export default Letters

