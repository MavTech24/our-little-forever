
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

import songs from '../data/songs'

const MusicContext = createContext(null)

export function MusicProvider({ children }) {
  const audioRef = useRef(null)

  const [currentSong, setCurrentSong] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(-1)

  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)

  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const [isShuffle, setIsShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState('off')

  const [error, setError] = useState(false)

  const playSong = async (song) => {
    const audio = audioRef.current

    if (!audio || !song?.audio) return

    const songIndex = songs.findIndex(
      (item) => item.id === song.id
    )

    try {
      if (currentSong?.id !== song.id) {
        audio.pause()
        audio.src = song.audio
        audio.load()

        setCurrentSong(song)
        setCurrentIndex(songIndex)
        setCurrentTime(0)
        setDuration(0)
      }

      audio.volume = volume
      audio.muted = isMuted

      await audio.play()

      setIsPlaying(true)
      setError(false)
    } catch {
      setIsPlaying(false)
      setError(true)
    }
  }

  const pauseSong = () => {
    audioRef.current?.pause()
    setIsPlaying(false)
  }

  const resumeSong = async () => {
    const audio = audioRef.current

    if (!audio || !currentSong) return

    try {
      audio.volume = volume
      audio.muted = isMuted

      await audio.play()

      setIsPlaying(true)
      setError(false)
    } catch {
      setError(true)
      setIsPlaying(false)
    }
  }

  const stopSong = () => {
    const audio = audioRef.current

    if (audio) {
      audio.pause()
      audio.currentTime = 0
      audio.removeAttribute('src')
      audio.load()
    }

    setCurrentSong(null)
    setCurrentIndex(-1)
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(false)
    setError(false)
  }

  const nextSong = async () => {
    if (songs.length === 0 || currentIndex === -1) return

    let nextIndex

    if (isShuffle && songs.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * songs.length)
      } while (nextIndex === currentIndex)
    } else {
      nextIndex = currentIndex + 1

      if (nextIndex >= songs.length) {
        if (repeatMode === 'all') {
          nextIndex = 0
        } else {
          pauseSong()
          return
        }
      }
    }

    await playSong(songs[nextIndex])
  }

  const previousSong = async () => {
    if (songs.length === 0 || currentIndex === -1) return

    const audio = audioRef.current

    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      setCurrentTime(0)
      return
    }

    let previousIndex = currentIndex - 1

    if (previousIndex < 0) {
      previousIndex = repeatMode === 'all'
        ? songs.length - 1
        : 0
    }

    await playSong(songs[previousIndex])
  }

  const toggleShuffle = () => {
    setIsShuffle((previous) => !previous)
  }

  const toggleRepeat = () => {
    setRepeatMode((previous) => {
      if (previous === 'off') return 'all'
      if (previous === 'all') return 'one'
      return 'off'
    })
  }

  const seekTo = (time) => {
    const audio = audioRef.current

    if (!audio) return

    audio.currentTime = time
    setCurrentTime(time)
  }

  const changeVolume = (newVolume) => {
    setVolume(newVolume)
    setIsMuted(newVolume === 0)

    if (audioRef.current) {
      audioRef.current.volume = newVolume
      audioRef.current.muted = false
    }
  }

  const toggleMute = () => {
    const nextMuted = !isMuted

    setIsMuted(nextMuted)

    if (audioRef.current) {
      audioRef.current.muted = nextMuted
    }
  }

  const handleSongEnded = () => {
    if (repeatMode === 'one') {
      const audio = audioRef.current

      if (audio) {
        audio.currentTime = 0
        audio.play().catch(() => {
          setIsPlaying(false)
          setError(true)
        })
      }

      return
    }

    nextSong()
  }

  // Connect music playback to supported device media controls
  useEffect(() => {
    if (
      typeof navigator === 'undefined' ||
      !('mediaSession' in navigator)
    ) {
      return
    }

    const mediaSession = navigator.mediaSession

    if (currentSong && typeof MediaMetadata !== 'undefined') {
      const artwork = currentSong.cover
        ? [
            {
              src: currentSong.cover,
              sizes: '512x512',
              type: 'image/jpeg',
            },
          ]
        : []

      mediaSession.metadata = new MediaMetadata({
        title: currentSong.title,
        artist: currentSong.artist,
        album: 'Our Little Forever',
        artwork,
      })
    } else {
      mediaSession.metadata = null
    }

    mediaSession.playbackState = isPlaying
      ? 'playing'
      : 'paused'

    const actions = [
      ['play', resumeSong],
      ['pause', pauseSong],
      ['nexttrack', nextSong],
      ['previoustrack', previousSong],
      ['seekto', (details) => {
        if (details.seekTime !== undefined) {
          seekTo(details.seekTime)
        }
      }],
      ['seekbackward', (details) => {
        const audio = audioRef.current

        if (audio) {
          const offset = details.seekOffset || 10
          seekTo(Math.max(0, audio.currentTime - offset))
        }
      }],
      ['seekforward', (details) => {
        const audio = audioRef.current

        if (audio) {
          const offset = details.seekOffset || 10
          seekTo(Math.min(duration, audio.currentTime + offset))
        }
      }],
    ]

    actions.forEach(([action, handler]) => {
      try {
        mediaSession.setActionHandler(action, handler)
      } catch {
        // Some browsers do not support every media action.
      }
    })

    return () => {
      actions.forEach(([action]) => {
        try {
          mediaSession.setActionHandler(action, null)
        } catch {
          // Ignore unsupported actions.
        }
      })
    }
  }, [
    currentSong,
    isPlaying,
    duration,
    resumeSong,
    pauseSong,
    nextSong,
    previousSong,
  ])

  // Keep the device's media progress information updated.
  useEffect(() => {
    if (
      typeof navigator === 'undefined' ||
      !('mediaSession' in navigator)
    ) {
      return
    }

    try {
      if (
        duration > 0 &&
        Number.isFinite(duration) &&
        typeof navigator.mediaSession.setPositionState === 'function'
      ) {
        navigator.mediaSession.setPositionState({
          duration,
          playbackRate: 1,
          position: Math.min(currentTime, duration),
        })
      }
    } catch {
      // Position information may not be supported.
    }
  }, [currentTime, duration])

  return (
    <MusicContext.Provider
      value={{
        songs,
        currentSong,
        currentIndex,
        isPlaying,
        volume,
        isMuted,
        currentTime,
        duration,
        isShuffle,
        repeatMode,
        error,
        playSong,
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
      }}
    >
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) =>
          setDuration(event.currentTarget.duration || 0)
        }
        onEnded={handleSongEnded}
        onError={() => {
          setError(true)
          setIsPlaying(false)
        }}
      />

      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  const context = useContext(MusicContext)

  if (!context) {
    throw new Error('useMusic must be used inside MusicProvider')
  }

  return context
}
