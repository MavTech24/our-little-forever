
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Heart,
  Music2,
  Headphones,
  Sparkles,
} from 'lucide-react'

import songs from '../../data/songs'
import SongCard from './SongCard'
import PageNavigation from '../../components/common/PageNavigation'

function Soundtrack() {
  const [openLyricsId, setOpenLyricsId] = useState(null)

  const toggleLyrics = (songId) => {
    setOpenLyricsId((currentId) =>
      currentId === songId ? null : songId
    )
  }

  return (
    <main className="min-h-screen bg-ivory px-5 pb-32 pt-10 sm:px-8">
      <div className="mx-auto max-w-3xl">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="mb-7 flex items-center justify-center gap-2">
            <Heart size={13} className="fill-rose text-rose" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-deep-rose">
              A little something from my heart
            </span>
            <Heart size={13} className="fill-rose text-rose" />
          </div>

          <h1 className="font-display text-4xl leading-tight text-charcoal sm:text-6xl">
            Our <span className="italic text-deep-rose">Soundtrack.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-charcoal/65 sm:text-base">
            Some feelings are difficult to put into words.
            Some songs say them better than I ever could.
            So, my love, I gathered a few melodies that
            carry little pieces of my heart.
          </p>

          <p className="mt-5 font-display text-lg italic text-deep-rose">
            Listen closely. There is a little of me in every song.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mx-auto mt-12 flex max-w-md items-center justify-center"
        >
          <div className="absolute h-64 w-64 rounded-full bg-blush/70 blur-3xl" />

          <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-rose-gold/30 bg-gradient-to-br from-[#F8E4E7] via-[#F5E8DF] to-[#EBD5D8] shadow-[0_20px_60px_rgba(184,107,122,0.13)] sm:h-72 sm:w-72">
            <div className="flex h-48 w-48 items-center justify-center rounded-full border border-white/60 bg-[#342A2D] shadow-xl sm:h-56 sm:w-56">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-[#E9D1CB]">
                <Music2 size={30} className="text-deep-rose" />
              </div>
            </div>

            <Sparkles size={22} className="absolute right-7 top-9 text-rose-gold" />
            <Heart size={20} className="absolute bottom-10 left-8 fill-rose text-rose" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mx-auto mt-12 max-w-lg rounded-2xl border border-rose-gold/20 bg-white/60 p-6 text-center shadow-sm sm:p-8"
        >
          <Headphones size={24} className="mx-auto mb-4 text-deep-rose" />

          <h2 className="font-display text-2xl text-charcoal">
            More than just songs.
          </h2>

          <p className="mt-3 text-sm leading-7 text-charcoal/65">
            Every song here has a reason for being here.
            Some remind me of you, some express what I feel,
            and some simply make me wish you were listening
            beside me.
          </p>

          <p className="mt-5 font-display text-base italic text-deep-rose">
            This little collection is yours.
          </p>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20"
        >
          <div className="mb-8 text-center">
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-deep-rose">
              A collection of feelings
            </span>

            <h2 className="mt-3 font-display text-3xl text-charcoal sm:text-4xl">
              Songs I chose <span className="italic text-deep-rose">for you.</span>
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-charcoal/60">
              Each melody holds a little meaning. Take your time,
              my love. I want you to feel every one of them.
            </p>
          </div>

          <div className="space-y-4">
            {songs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                isLyricsOpen={openLyricsId === song.id}
                onToggleLyrics={() => toggleLyrics(song.id)}
              />
            ))}
          </div>

          {songs.length === 0 && (
            <div className="rounded-2xl border border-rose-gold/20 bg-white/60 px-5 py-12 text-center">
              <Music2 size={30} className="mx-auto text-deep-rose" />

              <p className="mt-4 font-display text-xl text-charcoal">
                Our melodies are waiting.
              </p>

              <p className="mt-2 text-sm text-charcoal/60">
                The songs I choose for you will find their home here.
              </p>
            </div>
          )}
        </motion.section>

        <div className="mt-16 text-center">
          <Heart size={20} className="mx-auto fill-rose text-rose" />

          <p className="mx-auto mt-4 max-w-md font-display text-xl italic leading-relaxed text-deep-rose">
            If a song ever makes you think of me,
            just know that somewhere, I'm probably thinking of you too.
          </p>
        </div>

        <div className="mt-16">
          <PageNavigation
            previous={{
              path: '/reasons',
              label: 'Reasons I Love You',
            }}
            next={{
              path: '/final-surprise',
              label: 'A Final Surprise',
            }}
          />
        </div>

        <div className="mt-10 pb-6 text-center">
          <span className="text-[10px] uppercase tracking-[0.25em] text-deep-rose/60">
            Made with love, by Marvellous
          </span>
        </div>

      </div>
    </main>
  )
}

export default Soundtrack
