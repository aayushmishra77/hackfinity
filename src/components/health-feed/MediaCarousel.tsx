"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { MediaItem } from '../../types';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MediaCarouselProps {
  media: MediaItem[];
  postId: string;
}

export function MediaCarousel({ media, postId }: MediaCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const videoRef = useRef<HTMLVideoElement>(null);
  const currentMedia = media[currentIndex];

  // Intersection Observer for lazy loading
  const [containerRef, setContainerRef] = useState<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!containerRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef);
    return () => observer.disconnect();
  }, [containerRef]);

  // Preload adjacent images
  useEffect(() => {
    if (!isVisible) return;
    
    const preloadIndexes = [
      Math.max(0, currentIndex - 1),
      currentIndex,
      Math.min(media.length - 1, currentIndex + 1)
    ];

    preloadIndexes.forEach(index => {
      if (media[index] && media[index].type === 'image' && !loadedImages.has(index)) {
        const img = new Image();
        img.onload = () => {
          setLoadedImages(prev => new Set(prev).add(index));
        };
        img.src = media[index].url;
      }
    });
  }, [currentIndex, media, isVisible, loadedImages]);

  // Auto-pause video when not visible
  useEffect(() => {
    if (!isVisible && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  }, [isVisible]);

  const handlePrevious = () => {
    setCurrentIndex(prev => prev > 0 ? prev - 1 : prev);
  };

  const handleNext = () => {
    setCurrentIndex(prev => prev < media.length - 1 ? prev + 1 : prev);
  };

  const handleVideoToggle = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsVideoPlaying(true);
      } else {
        videoRef.current.pause();
        setIsVideoPlaying(false);
      }
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        handlePrevious();
        break;
      case 'ArrowRight':
        event.preventDefault();
        handleNext();
        break;
      case ' ':
        if (currentMedia?.type === 'video') {
          event.preventDefault();
          handleVideoToggle();
        }
        break;
    }
  };

  if (!media || media.length === 0) return null;

  return (
    <div 
      ref={setContainerRef}
      className="relative bg-black rounded-lg overflow-hidden aspect-square max-h-96"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label={`Media carousel with ${media.length} items`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full flex items-center justify-center"
        >
          {currentMedia?.type === 'image' ? (
            <ImageWithFallback
              src={currentMedia.url}
              alt={currentMedia.alt || `Image ${currentIndex + 1} of ${media.length}`}
              className="w-full h-full object-cover"
              loading={isVisible ? 'eager' : 'lazy'}
              onLoad={() => setLoadedImages(prev => new Set(prev).add(currentIndex))}
            />
          ) : currentMedia?.type === 'video' ? (
            <div className="relative w-full h-full">
              <video
                ref={videoRef}
                src={currentMedia.url}
                className="w-full h-full object-cover"
                muted={isMuted}
                loop
                playsInline
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
                onEnded={() => setIsVideoPlaying(false)}
                preload={isVisible ? 'metadata' : 'none'}
                aria-label={currentMedia.alt || `Video ${currentIndex + 1} of ${media.length}`}
              />
              
              {/* Video controls overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={handleVideoToggle}
                  className="text-white hover:bg-white/20 rounded-full"
                  aria-label={isVideoPlaying ? 'Pause video' : 'Play video'}
                >
                  {isVideoPlaying ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8" />
                  )}
                </Button>
              </div>
              
              {/* Mute toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMuteToggle}
                className="absolute bottom-2 right-2 text-white hover:bg-white/20 opacity-0 hover:opacity-100 transition-opacity"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </Button>
            </div>
          ) : null}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      {media.length > 1 && (
        <>
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 opacity-0 hover:opacity-100 transition-opacity disabled:opacity-30"
            aria-label="Previous media"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleNext}
            disabled={currentIndex === media.length - 1}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 opacity-0 hover:opacity-100 transition-opacity disabled:opacity-30"
            aria-label="Next media"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </>
      )}

      {/* Media indicators */}
      {media.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
          {media.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex
                  ? 'bg-white'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to media ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Loading indicator */}
      {currentMedia?.type === 'image' && !loadedImages.has(currentIndex) && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}