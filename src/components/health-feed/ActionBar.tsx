"use client";

import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import { Post } from '../../types';
import { Button } from '../ui/button';
import { toast } from 'sonner@2.0.3';

interface ActionBarProps {
  post: Post;
  onLikeToggle: () => void;
}

export function ActionBar({ post, onLikeToggle }: ActionBarProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const handleLike = () => {
    onLikeToggle();
    
    // Haptic feedback for mobile
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  const handleComment = () => {
    // Scroll to comment section or open comment modal
    toast.info('Comment feature coming soon!');
  };

  const handleShare = async () => {
    setIsSharing(true);
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Post by ${post.user.name}`,
          text: post.content || 'Check out this health post',
          url: window.location.href
        });
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(window.location.href);
        toast.success('Link copied to clipboard!');
      }
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        toast.error('Failed to share post');
      }
    } finally {
      setIsSharing(false);
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast.success(isBookmarked ? 'Removed from bookmarks' : 'Added to bookmarks');
  };

  const formatCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <div className="px-4 py-3 border-t border-gray-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Like Button */}
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`p-2 rounded-full transition-all transform active:scale-90 ${
                post.isLiked
                  ? 'text-red-500 hover:text-red-600 hover:bg-red-50'
                  : 'text-gray-600 hover:text-red-500 hover:bg-gray-50'
              }`}
              aria-label={post.isLiked ? 'Unlike post' : 'Like post'}
              aria-pressed={post.isLiked}
            >
              <Heart 
                className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''} ${
                  post.isLiked ? 'animate-pulse' : ''
                }`}
              />
            </Button>
            <span className="text-sm text-gray-600">
              {formatCount(post.likes)}
            </span>
          </div>

          {/* Comment Button */}
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleComment}
              className="p-2 text-gray-600 hover:text-blue-500 hover:bg-gray-50 rounded-full transform active:scale-90 transition-all"
              aria-label="Comment on post"
            >
              <MessageCircle className="w-5 h-5" />
            </Button>
            <span className="text-sm text-gray-600">
              {formatCount(post.comments)}
            </span>
          </div>

          {/* Share Button */}
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              disabled={isSharing}
              className="p-2 text-gray-600 hover:text-green-500 hover:bg-gray-50 rounded-full transform active:scale-90 transition-all"
              aria-label="Share post"
            >
              <Share2 className={`w-5 h-5 ${isSharing ? 'animate-spin' : ''}`} />
            </Button>
            <span className="text-sm text-gray-600">
              {formatCount(post.shares)}
            </span>
          </div>
        </div>

        {/* Bookmark Button */}
        <div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBookmark}
            className={`p-2 rounded-full transition-all transform active:scale-90 ${
              isBookmarked
                ? 'text-yellow-500 hover:text-yellow-600 hover:bg-yellow-50'
                : 'text-gray-600 hover:text-yellow-500 hover:bg-gray-50'
            }`}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
            aria-pressed={isBookmarked}
          >
            <Bookmark 
              className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`}
            />
          </Button>
        </div>
      </div>

      {/* Engagement Summary */}
      {(post.likes > 0 || post.comments > 0) && (
        <div className="mt-2 pt-2 border-t border-gray-50">
          <p className="text-xs text-gray-500">
            {post.likes > 0 && (
              <span>
                {formatCount(post.likes)} {post.likes === 1 ? 'like' : 'likes'}
              </span>
            )}
            {post.likes > 0 && post.comments > 0 && <span> • </span>}
            {post.comments > 0 && (
              <span>
                {formatCount(post.comments)} {post.comments === 1 ? 'comment' : 'comments'}
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}