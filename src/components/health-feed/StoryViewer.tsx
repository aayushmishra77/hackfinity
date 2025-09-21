"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Pause, Play, SkipForward, SkipBack } from 'lucide-react';
import { useFeedStore } from '../../stores/useFeedStore';
import { Story } from '../../types';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';

interface StoryViewerProps {
  stories: Story[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export function StoryViewer({ stories, initialIndex, isOpen, onClose }: StoryViewerProps) {
  const { storyViewState, updateStoryViewState, markStoryAsViewed } = useFeedStore();
  const [currentStoryIndex, setCurrentStoryIndex] = useState(initialIndex);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const currentStory = stories[currentStoryIndex];
  const currentMedia = currentStory?.media[currentMediaIndex];
  const STORY_DURATION = 5000; // 5 seconds per media item

  // Auto-progress through stories
  useEffect(() => {
    if (!isPlaying || !isOpen) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + (100 / (STORY_DURATION / 100));
        
        if (newProgress >= 100) {
          handleNext();
          return 0;
        }
        
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, isOpen, currentStoryIndex, currentMediaIndex]);

  // Mark story as viewed
  useEffect(() => {
    if (currentStory && progress > 50) { // Mark as viewed when 50% watched
      markStoryAsViewed(currentStory.id);
    }
  }, [currentStory, progress, markStoryAsViewed]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          handlePrevious();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        case ' ':
          e.preventDefault();
          setIsPlaying(!isPlaying);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, isPlaying]);

  const handleNext = useCallback(() => {
    if (!currentStory) return;
    
    // Check if there are more media items in current story
    if (currentMediaIndex < currentStory.media.length - 1) {
      setCurrentMediaIndex(prev => prev + 1);
      setProgress(0);
    } 
    // Move to next story
    else if (currentStoryIndex < stories.length - 1) {
      setCurrentStoryIndex(prev => prev + 1);
      setCurrentMediaIndex(0);
      setProgress(0);
    } 
    // End of stories
    else {
      onClose();
    }
  }, [currentStory, currentMediaIndex, currentStoryIndex, stories.length, onClose]);

  const handlePrevious = useCallback(() => {
    // Check if there are previous media items in current story
    if (currentMediaIndex > 0) {
      setCurrentMediaIndex(prev => prev - 1);
      setProgress(0);
    }
    // Move to previous story
    else if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1);
      const prevStory = stories[currentStoryIndex - 1];
      setCurrentMediaIndex(prevStory.media.length - 1);
      setProgress(0);
    }
  }, [currentMediaIndex, currentStoryIndex, stories]);

  const handleStoryClick = (index: number) => {
    setCurrentStoryIndex(index);
    setCurrentMediaIndex(0);
    setProgress(0);
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }
  };

  if (!isOpen || !currentStory) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black"
        role="dialog"
        aria-modal="true"
        aria-label="Story viewer"
      >
        {/* Progress bars */}
        <div className="absolute top-4 left-4 right-4 z-10">
          <div className="flex space-x-1">
            {currentStory.media.map((_, mediaIndex) => (
              <div
                key={mediaIndex}
                className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-white transition-all duration-100 ease-linear"
                  style={{
                    width: mediaIndex === currentMediaIndex 
                      ? `${progress}%` 
                      : mediaIndex < currentMediaIndex 
                        ? '100%' 
                        : '0%'
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Header */}
        <div className="absolute top-12 left-4 right-4 z-10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="w-8 h-8 border-2 border-white">
              <AvatarImage src={currentStory.user.avatar} alt={currentStory.user.name} />
              <AvatarFallback className="text-xs">
                {currentStory.user.name.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-white text-sm font-medium">{currentStory.user.name}</p>
              <p className="text-white/70 text-xs">{formatTimeAgo(currentStory.timestamp)}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white hover:bg-white/20"
              aria-label={isPlaying ? 'Pause story' : 'Play story'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20"
              aria-label="Close story viewer"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Main content */}
        <div className="flex items-center justify-center h-full">
          {currentMedia && (
            <motion.div
              key={`${currentStoryIndex}-${currentMediaIndex}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-md max-h-full"
            >
              {currentMedia.type === 'image' ? (
                <img
                  src={currentMedia.url}
                  alt={currentMedia.alt}
                  className="w-full h-auto object-contain max-h-screen"
                  onLoad={() => setIsPlaying(true)}
                />
              ) : (
                <video
                  src={currentMedia.url}
                  className="w-full h-auto object-contain max-h-screen"
                  autoPlay
                  muted
                  loop={false}
                  onEnded={handleNext}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
              )}
            </motion.div>
          )}
        </div>

        {/* Navigation areas */}
        <button
          className="absolute left-0 top-0 bottom-0 w-1/3 z-10"
          onClick={handlePrevious}
          aria-label="Previous story"
        />
        <button
          className="absolute right-0 top-0 bottom-0 w-1/3 z-10"
          onClick={handleNext}
          aria-label="Next story"
        />

        {/* Story navigation */}
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="flex justify-center space-x-2">
            {stories.map((story, index) => (
              <button
                key={story.id}
                onClick={() => handleStoryClick(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStoryIndex
                    ? 'bg-white'
                    : 'bg-white/50'
                }`}
                aria-label={`Go to ${story.user.name}'s story`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}