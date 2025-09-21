"use client";

import React, { useRef, useEffect } from 'react';
import { useFeedStore } from '../../stores/useFeedStore';
import { Story } from '../../types';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';

interface StoryStripProps {
  onStoryClick: (story: Story, index: number) => void;
}

export function StoryStrip({ onStoryClick }: StoryStripProps) {
  const { stories } = useFeedStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to show unviewed stories
  useEffect(() => {
    if (scrollRef.current) {
      const firstUnviewedIndex = stories.findIndex(story => !story.isViewed);
      if (firstUnviewedIndex > 0) {
        const storyWidth = 80; // Width + margin
        scrollRef.current.scrollTo({
          left: firstUnviewedIndex * storyWidth,
          behavior: 'smooth'
        });
      }
    }
  }, [stories]);

  const handleKeyDown = (event: React.KeyboardEvent, story: Story, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onStoryClick(story, index);
    }
  };

  if (stories.length === 0) {
    return (
      <div className="p-4">
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex-shrink-0">
              <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse" />
              <div className="w-12 h-3 bg-gray-200 rounded mt-2 mx-auto animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div 
        ref={scrollRef}
        className="flex space-x-4 overflow-x-auto scrollbar-hide p-4"
        role="list"
        aria-label="User stories"
      >
        {stories.map((story, index) => (
          <div
            key={story.id}
            className="flex-shrink-0 cursor-pointer group animate-in slide-in-from-left duration-300"
            style={{ animationDelay: `${index * 100}ms` }}
            role="listitem"
          >
            <button
              onClick={() => onStoryClick(story, index)}
              onKeyDown={(e) => handleKeyDown(e, story, index)}
              className="focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded-full transform transition-transform hover:scale-105"
              aria-label={`View ${story.user.name}'s story`}
            >
              <div className="relative">
                <div 
                  className={`w-16 h-16 rounded-full p-1 ${
                    story.isViewed 
                      ? 'bg-gray-300' 
                      : 'bg-gradient-to-tr from-emerald-500 via-cyan-500 to-purple-500'
                  }`}
                >
                  <Avatar className="w-full h-full border-2 border-white">
                    <AvatarImage 
                      src={story.user.avatar} 
                      alt={story.user.name}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-cyan-400 text-white">
                      {story.user.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </div>
                
                {/* Online indicator for health workers */}
                {story.user.role === 'health-worker' && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                )}
                
                {/* View count badge */}
                {story.viewCount > 0 && (
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {story.viewCount > 99 ? '99+' : story.viewCount}
                  </div>
                )}
              </div>
              
              <p className="text-xs text-gray-700 mt-1 max-w-16 truncate text-center group-hover:text-emerald-600 transition-colors">
                {story.user.name.split(' ')[0]}
              </p>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}