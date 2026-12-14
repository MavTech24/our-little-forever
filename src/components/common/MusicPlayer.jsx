
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import {
  Play,
  Pause,
  Music2,
  Volume2,
  VolumeX,
  Disc3,
  X,
  Download,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'

import { useMusic } from '../../context/MusicContext'

function formatTime(time) {
  if (!Number.isFinite(time)) return '0:00'

  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

function MusicPlayer() {
  const [isExpanded, setIsExpanded] = useState(false)

  const {
    currentSong,
    isPlaying,
    volume,
    isMuted,
    currentTime,
    duration,
    isShuffle,
    repeatMode,
    error,
    pauseSong,
    resumeSong,
    stopSong,
    nextSong,
    previousSong,
    toggleShuffle,
    toggleRepeat,
    seekTo,
    changeVolume,
    toggleMute,
  } = useMusic()

  if (!currentSong) return null

  return (
    <div className="fixed bottom-[calc(112px+env(safe-area-inset-bottom))] left-1/2 z-50 w-[calc(100%-24px)] max-w-[400px] -translate-x-1/2">

      <AnimatePresence mode="wait">

        {!isExpanded ? (
          <motion.div
            key="compact-player"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-3 rounded-full border border-white/80 bg-ivory/95 px-3 py-2 shadow-[0_5px_25px_rgba(90,45,55,0.18)] backdrop-blur-xl"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-deep-rose">
              {isPlaying ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 8,
                    ease: 'linear',
                  }}
                >
                  <Disc3 size={21} />
                </motion.div>
              ) : (
                <Music2 size={20} />
              )}
            </div>

            <button
              onClick={() => setIsExpanded(true)}
              className="min-w-0 flex-1 text-left"
              aria-label="Expand music player"
            >
              <p className="truncate font-display text-sm font-semibold text-charcoal">
                {currentSong.title}
              </p>

              <p className="truncate text-xs text-charcoal/55">
                {currentSong.artist}
              </p>
            </button>

            <button
              onClick={isPlaying ? pauseSong : resumeSong}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-deep-rose text-white transition hover:bg-rose"
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
            >
              {isPlaying ? (
                <Pause size={18} />
              ) : (
                <Play size={18} className="ml-0.5" />
              )}
            </button>

            <button
              onClick={() => setIsExpanded(true)}
              className="flex h-9 w-8 shrink-0 items-center justify-center text-deep-rose"
              aria-label="Show music controls"
            >
              <ChevronUp size={20} />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="expanded-player"
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="rounded-2xl border border-white/80 bg-ivory/95 p-3 shadow-[0_8px_35px_rgba(90,45,55,0.2)] backdrop-blur-xl"
          >

            {/* Header */}
            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-deep-rose">
                {isPlaying ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 8,
                      ease: 'linear',
                    }}
                  >
                    <Disc3 size={21} />
                  </motion.div>
                ) : (
                  <Music2 size={20} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-semibold text-charcoal">
                  {currentSong.title}
                </p>

                <p className="truncate text-xs text-charcoal/55">
                  {currentSong.artist}
                </p>
              </div>

              <a
                href={currentSong.audio}
                download
                className="flex h-9 w-9 items-center justify-center rounded-full text-deep-rose hover:bg-blush"
                aria-label="Download song"
              >
                <Download size={17} />
              </a>

              <button
                onClick={() => setIsExpanded(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal/55 hover:bg-blush"
                aria-label="Collapse music player"
              >
                <ChevronDown size={20} />
              </button>

              <button
                onClick={stopSong}
                className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal/45 hover:bg-blush hover:text-deep-rose"
                aria-label="Stop music"
              >
                <X size={17} />
              </button>

            </div>

            {/* Progress */}
            <div className="mt-3">

              <input
                type="range"
                min="0"
                max={duration || 1}
                step="1"
                value={Math.min(currentTime, duration || 1)}
                onChange={(event) =>
                  seekTo(Number(event.target.value))
                }
                disabled={!duration}
                aria-label="Song progress"
                className="h-1 w-full cursor-pointer accent-deep-rose disabled:cursor-not-allowed"
              />

              <div className="mt-1 flex justify-between text-[11px] tabular-nums text-charcoal/55">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>

            </div>

            {/* Main controls */}
            <div className="mt-2 flex items-center justify-between">

              <button
                onClick={toggleShuffle}
                className={`flex h-9 w-9 items-center justify-center rounded-full ${
                  isShuffle
                    ? 'bg-blush text-deep-rose'
                    : 'text-charcoal/50'
                }`}
                aria-label="Toggle shuffle"
                aria-pressed={isShuffle}
              >
                <Shuffle size={17} />
              </button>

              <button
                onClick={previousSong}
                className="flex h-9 w-9 items-center justify-center text-charcoal"
                aria-label="Previous song"
              >
                <SkipBack size={19} fill="currentColor" />
              </button>

              <button
                onClick={isPlaying ? pauseSong : resumeSong}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-deep-rose text-white shadow-md hover:bg-rose"
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
              >
                {isPlaying ? (
                  <Pause size={19} />
                ) : (
                  <Play size={19} className="ml-0.5" />
                )}
              </button>

              <button
                onClick={nextSong}
                className="flex h-9 w-9 items-center justify-center text-charcoal"
                aria-label="Next song"
              >
                <SkipForward size={19} fill="currentColor" />
              </button>

              <button
                onClick={toggleRepeat}
                className={`flex h-9 w-9 items-center justify-center rounded-full ${
                  repeatMode !== 'off'
                    ? 'bg-blush text-deep-rose'
                    : 'text-charcoal/50'
                }`}
                aria-label={`Repeat ${repeatMode}`}
              >
                {repeatMode === 'one' ? (
                  <Repeat1 size={18} />
                ) : (
                  <Repeat size={18} />
                )}
              </button>

            </div>

            {/* Volume */}
            <div className="mt-2 flex items-center gap-3 border-t border-rose-gold/15 pt-3">

              <button
                onClick={toggleMute}
                className="flex h-8 w-8 shrink-0 items-center justify-center text-deep-rose"
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX size={17} />
                ) : (
                  <Volume2 size={17} />
                )}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={(event) =>
                  changeVolume(Number(event.target.value))
                }
                aria-label="Music volume"
                className="h-1 w-full cursor-pointer accent-deep-rose"
              />

            </div>

            {error && (
              <p className="mt-2 text-center text-xs text-red-600">
                We couldn't load this song. Please check the audio file.
              </p>
            )}

          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}

export default MusicPlayer
