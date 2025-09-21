"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RefreshCw, Wifi, WifiOff, ArrowLeft } from 'lucide-react';
import { useFeedStore } from '../../stores/useFeedStore';
import { Story } from '../../types';
import { StoryStrip } from './StoryStrip';
import { StoryViewer } from './StoryViewer';
import { PostCard } from './PostCard';
import { Button } from '../ui/button';
import { Alert, AlertDescription } from '../ui/alert';

interface HealthFeedProps {
  user: any;
  onBack: () => void;
}

export function HealthFeed({ user, onBack }: HealthFeedProps) {
  const {
    stories,
    posts,
    isLoading,
    hasMore,
    refreshFeed,
    loadMorePosts
  } = useFeedStore();

  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);
  const [isStoryViewerOpen, setIsStoryViewerOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [visiblePosts, setVisiblePosts] = useState<Set<string>>(new Set());
  
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const postsContainerRef = useRef<HTMLDivElement>(null);

  // Network status monitoring
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Initial data load
  useEffect(() => {
    if (stories.length === 0 && posts.length === 0) {
      refreshFeed();
    }
  }, [stories.length, posts.length, refreshFeed]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!loadMoreRef.current || !hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !isLoading) {
          loadMorePosts();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasMore, isLoading, loadMorePosts]);

  // Intersection Observer for post visibility (performance optimization)
  useEffect(() => {
    if (!postsContainerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const postId = entry.target.getAttribute('data-post-id');
          if (postId) {
            setVisiblePosts(prev => {
              const newSet = new Set(prev);
              if (entry.isIntersecting) {
                newSet.add(postId);
              } else {
                newSet.delete(postId);
              }
              return newSet;
            });
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '50px 0px'
      }
    );

    const postElements = postsContainerRef.current.querySelectorAll('[data-post-id]');
    postElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [posts]);

  const handleStoryClick = useCallback((story: Story, index: number) => {
    setSelectedStoryIndex(index);
    setIsStoryViewerOpen(true);
  }, []);

  const handleRefresh = useCallback(async () => {
    await refreshFeed();
  }, [refreshFeed]);

  const handleRetry = useCallback(() => {
    if (isOnline) {
      refreshFeed();
    }
  }, [isOnline, refreshFeed]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center">
              <span className="text-white text-lg">🏥</span>
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">Health Feed</h1>
              <p className="text-xs text-gray-500">Stay connected with your health community</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Network status indicator */}
            <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`} />
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              disabled={isLoading || !isOnline}
              className="text-gray-600 hover:text-emerald-600"
              aria-label="Refresh feed"
            >
              <div className={`${isLoading ? 'animate-spin' : ''}`}>
                <RefreshCw className="w-4 h-4" />
              </div>
            </Button>
          </div>
        </div>
      </div>

      {/* Offline Notice */}
      {!isOnline && (
        <Alert className="mx-4 mt-4 border-orange-200 bg-orange-50">
          <WifiOff className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            You're currently offline. Some features may be limited.
            <Button
              variant="link"
              size="sm"
              onClick={handleRetry}
              className="p-0 h-auto ml-2 text-orange-600 hover:text-orange-700"
            >
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Stories Strip */}
      <StoryStrip onStoryClick={handleStoryClick} />

      {/* Posts Feed */}
      <div 
        ref={postsContainerRef}
        className="pb-20 lg:pb-8"
        role="feed"
        aria-label="Health posts feed"
      >
        <div className="max-w-2xl mx-auto px-4 space-y-6">
          {posts.length === 0 && !isLoading ? (
            <div className="text-center py-16 animate-in fade-in duration-500">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📱</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-500 mb-4">Be the first to share a health tip or story!</p>
              <Button
                onClick={handleRefresh}
                disabled={!isOnline}
                className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600"
              >
                {isOnline ? 'Refresh Feed' : 'Connect to Internet'}
              </Button>
            </div>
          ) : (
            posts.map((post, index) => (
              <div
                key={post.id}
                data-post-id={post.id}
                className="animate-in slide-in-from-bottom duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <PostCard
                  post={post}
                  isVisible={visiblePosts.has(post.id)}
                />
              </div>
            ))
          )}

          {/* Load More Trigger */}
          {hasMore && (
            <div
              ref={loadMoreRef}
              className="flex justify-center py-8"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2 text-gray-500">
                  <div className="w-4 h-4 border-2 border-gray-300 border-t-emerald-500 rounded-full animate-spin" />
                  <span className="text-sm">Loading more posts...</span>
                </div>
              ) : (
                <Button
                  variant="outline"
                  onClick={loadMorePosts}
                  disabled={!isOnline}
                  className="border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                >
                  Load More Posts
                </Button>
              )}
            </div>
          )}

          {/* End of Feed */}
          {!hasMore && posts.length > 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500 text-sm">You're all caught up! 🎉</p>
            </div>
          )}
        </div>
      </div>

      {/* Story Viewer Modal */}
      {isStoryViewerOpen && selectedStoryIndex !== null && (
        <StoryViewer
          stories={stories}
          initialIndex={selectedStoryIndex}
          isOpen={isStoryViewerOpen}
          onClose={() => {
            setIsStoryViewerOpen(false);
            setSelectedStoryIndex(null);
          }}
        />
      )}
    </div>
  );
}