'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlayIcon, PauseIcon, Volume2Icon, VolumeXIcon, MaximizeIcon, UploadIcon } from 'lucide-react';

interface VideoPlayerProps {
  videoSource?: string | null;
  onVideoLoad?: (source: string) => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoSource, onVideoLoad }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(75);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseInt(e.target.value));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      const videoUrl = URL.createObjectURL(file);
      onVideoLoad?.(videoUrl);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full relative">
      {/* Subtle edge gradients */}
      <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-background to-transparent pointer-events-none z-20"></div>
      <div className="absolute bottom-12 left-0 w-full h-8 bg-gradient-to-t from-background to-transparent pointer-events-none z-20"></div>
      <div className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-background to-transparent pointer-events-none z-20"></div>
      <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-background to-transparent pointer-events-none z-20"></div>
      
      {/* Video Display Area */}
      <div className="flex-1 relative bg-black/90 flex items-center justify-center">
        {videoSource ? (
          <video
            className="max-w-full max-h-full object-contain"
            src={videoSource}
            controls={false}
            onTimeUpdate={(e) => setCurrentTime((e.target as HTMLVideoElement).currentTime)}
            onLoadedMetadata={(e) => setDuration((e.target as HTMLVideoElement).duration)}
          />
        ) : (
          <div className="w-full h-full">
            {/* Empty video area - no placeholder */}
          </div>
        )}
        
        {/* Video Overlay Controls (when video is loaded) */}
        {videoSource && (
          <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                variant="ghost"
                size="lg"
                onClick={handlePlayPause}
                className="bg-black/50 hover:bg-black/70 text-white border-0"
              >
                {isPlaying ? (
                  <PauseIcon className="h-8 w-8" />
                ) : (
                  <PlayIcon className="h-8 w-8" />
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
      
      {/* Video Controls Bar */}
      <div className="bg-black/95 text-white p-3 space-y-2">
        {/* Progress Bar */}
        <div className="w-full">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={(e) => setCurrentTime(parseInt(e.target.value))}
            className="w-full h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
          />
        </div>
        
        {/* Control Buttons and Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {/* Play/Pause Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePlayPause}
              disabled={!videoSource}
              className="text-white hover:bg-white/20 p-1"
            >
              {isPlaying ? (
                <PauseIcon className="h-4 w-4" />
              ) : (
                <PlayIcon className="h-4 w-4" />
              )}
            </Button>
            
            {/* Volume Control */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMuteToggle}
                disabled={!videoSource}
                className="text-white hover:bg-white/20 p-1"
              >
                {isMuted || volume === 0 ? (
                  <VolumeXIcon className="h-4 w-4" />
                ) : (
                  <Volume2Icon className="h-4 w-4" />
                )}
              </Button>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                disabled={!videoSource}
                className="w-20 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            
            {/* Time Display */}
            <div className="text-[10px] text-white/80">
              {videoSource ? (
                <>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </>
              ) : (
                '0:00 / 0:00'
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Upload Button */}
            <label className="cursor-pointer">
              <input
                type="file"
                accept="video/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <UploadIcon className="h-4 w-4" />
              </Button>
            </label>
            
            {/* Fullscreen Button */}
            <Button
              variant="ghost"
              size="sm"
              disabled={!videoSource}
              className="text-white hover:bg-white/20 p-1"
            >
              <MaximizeIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default VideoPlayer;