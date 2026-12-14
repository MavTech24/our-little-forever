
import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Music2,
  Play,
  Pause,
  Heart,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react'

import { useMusic } from '../../context/MusicContext'

function SongCard({ song }) {
  const [showLyrics, setShowLyrics] = useState(false)
  const savedScrollPosition = useRef(0)

  const {
    currentSong,
    isPlaying,
    playSong,
    pauseSong,
    resumeSong,
    error,
  } = useMusic()

  const isCurrentSong = currentSong?.id === song.id
  const isThisSongPlaying = isCurrentSong && isPlaying

  const handlePlayback = () => {
    if (isThisSongPlaying) {
      pauseSong()
      return
    }

    if (isCurrentSong) {
      resumeSong()
      return
    }

    playSong(song)
  }

  const toggleLyrics = () => {
    if (!showLyrics) {
      // Save the exact page position before opening lyrics.
      savedScrollPosition.current = window.scrollY
      setShowLyrics(true)
    } else {
      setShowLyrics(false)
    }
  }

  const closeLyrics = () => {
    setShowLyrics(false)
  }

  const restoreScrollPosition = () => {
    window.scrollTo(0, savedScrollPosition.current)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`overflow-hidden rounded-2xl border bg-white/75 shadow-[0_5px_25px_rgba(90,45,55,0.05)] ${
        isCurrentSong
          ? 'border-deep-rose/50'
          : 'border-rose-gold/20'
      }`}
    >
      <div className="flex gap-3 p-3 sm:gap-5 sm:p-5">
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-blush to-warm-beige sm:h-32 sm:w-32">
          {song.cover ? (
            <img
              src={song.cover}
              alt={`${song.title} album artwork`}
              className="h-full w-full object-cover"
            />
          ) : (
            <Music2 size={30} className="text-deep-rose/70" />
          )}

          {isThisSongPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-charcoal/35">
              <Music2 size={27} className="text-white" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 py-1">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-deep-rose">
            {song.category}
          </p>

          <h3 className="mt-2 font-display text-lg font-semibold leading-tight text-charcoal sm:text-xl">
            {song.title}
          </h3>

          <p className="mt-1 text-xs text-charcoal/55">
            {song.artist}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <Heart size={12} className="shrink-0 fill-rose text-rose" />

            <p className="text-xs italic leading-5 text-charcoal/70">
              {song.dedication}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-rose-gold/15 px-4 py-3">
        <button
          onClick={handlePlayback}
          className="inline-flex items-center gap-2 rounded-full bg-deep-rose px-4 py-2 text-xs font-medium text-white transition hover:bg-rose"
        >
          {isThisSongPlaying ? (
            <>
              <Pause size={14} />
              Pause
            </>
          ) : (
            <>
              <Play size={14} fill="currentColor" />
              Play Song
            </>
          )}
        </button>

        <button
          onClick={toggleLyrics}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-deep-rose transition hover:text-rose"
          aria-expanded={showLyrics}
        >
          {showLyrics ? 'Hide Lyrics' : 'Show Lyrics'}

          {showLyrics ? (
            <ChevronUp size={15} />
          ) : (
            <ChevronDown size={15} />
          )}
        </button>
      </div>

      {isCurrentSong && error && (
        <p className="px-4 pb-3 text-xs text-red-600">
          This song could not be loaded. Please check its filename.
        </p>
      )}

      <AnimatePresence onExitComplete={restoreScrollPosition}>
        {showLyrics && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-rose-gold/15 bg-blush/20 px-5 py-5">
              <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-deep-rose">
                The words behind the melody
              </p>

              {song.lyrics ? (
                <p className="font-serif text-lg sm:text-xl leading-[2.1] tracking-wide text-[#5B454B] text-center whitespace-pre-line px-3">
                  {song.lyrics}
                </p>
              ) : (
                <p className="text-center text-xs italic text-charcoal/50">
                  The lyrics for this song haven't been added yet.
                </p>
              )}

              <button
                onClick={closeLyrics}
                className="mx-auto mt-6 flex items-center gap-2 rounded-full border border-rose-gold/30 bg-white/70 px-5 py-2.5 text-xs font-medium text-deep-rose transition hover:bg-blush"
              >
                <X size={14} />
                Close Lyrics
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

export default SongCard
