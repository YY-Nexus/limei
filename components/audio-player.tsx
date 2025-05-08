"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward } from "lucide-react"

interface AudioPlayerProps {
  src: string
  title: string
  autoPlay?: boolean
  onEnded?: () => void
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, title, autoPlay = false, onEnded }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
      setIsLoading(false)
      if (autoPlay) {
        audio.play().catch(() => {
          // 自动播放可能被浏览器阻止
          setIsPlaying(false)
        })
      }
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      if (onEnded) onEnded()
    }

    audio.addEventListener("loadedmetadata", handleLoadedMetadata)
    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata)
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [autoPlay, onEnded])

  // 当src改变时重置状态
  useEffect(() => {
    setIsLoading(true)
    setCurrentTime(0)
    setIsPlaying(false)
  }, [src])

  const togglePlay = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {
        // 播放可能被浏览器阻止
        setIsPlaying(false)
      })
    }
    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    audioRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return
    const newTime = Number.parseFloat(e.target.value)
    audioRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }

  const skipBackward = () => {
    if (!audioRef.current) return
    audioRef.current.currentTime = Math.max(0, currentTime - 10)
  }

  const skipForward = () => {
    if (!audioRef.current) return
    audioRef.current.currentTime = Math.min(duration, currentTime + 10)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 w-full">
      <audio ref={audioRef} src={src} preload="metadata" />

      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-medium text-gray-700 truncate max-w-[200px]">{title}</div>
        <div className="text-xs text-gray-500">
          {formatTime(currentTime)} / {isLoading ? "--:--" : formatTime(duration)}
        </div>
      </div>

      <div className="w-full mb-3">
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={handleSeek}
          disabled={isLoading}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
        />
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={toggleMute}
          className="p-1.5 rounded-full hover:bg-gray-100 text-gray-700"
          aria-label={isMuted ? "取消静音" : "静音"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <div className="flex items-center space-x-2">
          <button
            onClick={skipBackward}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-700"
            aria-label="后退10秒"
          >
            <SkipBack size={18} />
          </button>

          <button
            onClick={togglePlay}
            disabled={isLoading}
            className={`p-2 rounded-full ${
              isLoading ? "bg-gray-200 text-gray-400" : "bg-pink-500 text-white hover:bg-pink-600"
            }`}
            aria-label={isPlaying ? "暂停" : "播放"}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <button
            onClick={skipForward}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-700"
            aria-label="前进10秒"
          >
            <SkipForward size={18} />
          </button>
        </div>
        <div className="w-8"></div> {/* 占位元素，保持布局平衡 */}
      </div>
    </div>
  )
}
