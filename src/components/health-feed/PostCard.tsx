"use client";

import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Post } from '../../types';
import { useFeedStore } from '../../stores/useFeedStore';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { MediaCarousel } from './MediaCarousel';
import { ActionBar } from './ActionBar';

interface PostCardProps {
  post: Post;
  isVisible?: boolean;
}

export function PostCard({ post, isVisible = true }: PostCardProps) {
  const { likePost, unlikePost } = useFeedStore();
  const [showFullContent, setShowFullContent] = useState(false);

  const handleLikeToggle = () => {
    if (post.isLiked) {
      unlikePost(post.id);
    } else {
      likePost(post.id);
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const truncateContent = (content: string, maxLength: number = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <article
      className={`bg-white/95 backdrop-blur-sm rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      role="article"
      aria-labelledby={`post-${post.id}-author`}
    >
      {/* Post Header */}
      <div className="p-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={post.user.avatar} alt={post.user.name} />
              <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-cyan-400 text-white">
                {post.user.name.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div>
              <h3 
                id={`post-${post.id}-author`}
                className="font-medium text-gray-900 text-sm"
              >
                {post.user.name}
                {post.user.role === 'health-worker' && (
                  <Badge 
                    variant="secondary" 
                    className="ml-2 text-xs bg-emerald-100 text-emerald-700"
                  >
                    Health Worker
                  </Badge>
                )}
              </h3>
              <p className="text-xs text-gray-500">
                {formatTimeAgo(post.timestamp)}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-gray-600"
            aria-label="More options"
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Post Content */}
      {post.content && (
        <div className="px-4 pb-3">
          <p className="text-gray-800 text-sm leading-relaxed">
            {showFullContent ? post.content : truncateContent(post.content)}
            {post.content.length > 150 && (
              <button
                onClick={() => setShowFullContent(!showFullContent)}
                className="text-emerald-600 hover:text-emerald-700 ml-1 text-sm font-medium"
                aria-expanded={showFullContent}
              >
                {showFullContent ? 'Show less' : 'Show more'}
              </button>
            )}
          </p>
          
          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="text-xs text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Media */}
      {post.media && post.media.length > 0 && (
        <MediaCarousel media={post.media} postId={post.id} />
      )}

      {/* Action Bar */}
      <ActionBar
        post={post}
        onLikeToggle={handleLikeToggle}
      />
    </article>
  );
}