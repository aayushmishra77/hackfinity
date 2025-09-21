import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowLeft, Heart, Apple, Dumbbell, Book, Play, Share, BookmarkPlus, ThumbsUp, Clock, User } from 'lucide-react';
import type { User } from '../App';

interface PersonalizedFeedProps {
  user: User;
  onBack: () => void;
}

const feedContent = [
  {
    id: 1,
    type: 'video',
    title: '5-Minute Morning Yoga for Diabetics',
    description: 'Start your day with gentle stretches that help regulate blood sugar levels.',
    category: 'exercise',
    duration: '5 min',
    author: 'Dr. Yoga Guru',
    thumbnail: '🧘‍♀️',
    views: '12K views',
    likes: 245,
    isLiked: false,
    isBookmarked: false,
    language: 'Hindi',
    tags: ['diabetes', 'yoga', 'morning-routine'],
  },
  {
    id: 2,
    type: 'article',
    title: 'Top 10 Foods to Control Blood Sugar',
    description: 'Discover natural foods that help maintain healthy glucose levels throughout the day.',
    category: 'nutrition',
    readTime: '3 min read',
    author: 'Nutritionist Priya',
    thumbnail: '🥗',
    views: '8K views',
    likes: 189,
    isLiked: true,
    isBookmarked: true,
    language: 'English',
    tags: ['nutrition', 'diabetes', 'healthy-eating'],
  },
  {
    id: 3,
    type: 'infographic',
    title: 'Understanding Blood Pressure Readings',
    description: 'Visual guide to interpreting your BP measurements and when to seek help.',
    category: 'education',
    readTime: '2 min read',
    author: 'Health Team',
    thumbnail: '📊',
    views: '15K views',
    likes: 312,
    isLiked: false,
    isBookmarked: false,
    language: 'Hindi',
    tags: ['blood-pressure', 'education', 'health-basics'],
  },
  {
    id: 4,
    type: 'video',
    title: 'Walking After Meals: Why It Matters',
    description: 'Learn how a simple 10-minute walk can improve your digestion and blood sugar.',
    category: 'exercise',
    duration: '8 min',
    author: 'Fitness Coach Raj',
    thumbnail: '🚶‍♂️',
    views: '6K views',
    likes: 156,
    isLiked: false,
    isBookmarked: false,
    language: 'English',
    tags: ['walking', 'diabetes', 'post-meal'],
  },
  {
    id: 5,
    type: 'recipe',
    title: 'Diabetic-Friendly Dal Recipe',
    description: 'Protein-rich lentil curry that\'s delicious and helps stabilize blood sugar.',
    category: 'nutrition',
    cookTime: '25 min',
    author: 'Chef Meera',
    thumbnail: '🍛',
    views: '9K views',
    likes: 278,
    isLiked: true,
    isBookmarked: false,
    language: 'Hindi',
    tags: ['recipe', 'diabetes', 'indian-food'],
  },
  {
    id: 6,
    type: 'article',
    title: 'Managing Stress for Better Health',
    description: 'Simple techniques to reduce stress and improve your overall well-being.',
    category: 'wellness',
    readTime: '4 min read',
    author: 'Mental Health Expert',
    thumbnail: '🧘',
    views: '11K views',
    likes: 198,
    isLiked: false,
    isBookmarked: true,
    language: 'English',
    tags: ['stress-management', 'mental-health', 'wellness'],
  },
];

const categories = [
  { key: 'all', label: 'All', icon: '📱', color: 'bg-purple-100 text-purple-700' },
  { key: 'exercise', label: 'Exercise', icon: '💪', color: 'bg-blue-100 text-blue-700' },
  { key: 'nutrition', label: 'Nutrition', icon: '🥗', color: 'bg-green-100 text-green-700' },
  { key: 'education', label: 'Learn', icon: '📚', color: 'bg-orange-100 text-orange-700' },
  { key: 'wellness', label: 'Wellness', icon: '🧘', color: 'bg-pink-100 text-pink-700' },
];

export function PersonalizedFeed({ user, onBack }: PersonalizedFeedProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [feedItems, setFeedItems] = useState(feedContent);

  const filteredContent = activeCategory === 'all' 
    ? feedItems 
    : feedItems.filter(item => item.category === activeCategory);

  const handleLike = (id: number) => {
    setFeedItems(items => 
      items.map(item => 
        item.id === id ? { 
          ...item, 
          isLiked: !item.isLiked,
          likes: item.isLiked ? item.likes - 1 : item.likes + 1
        } : item
      )
    );
  };

  const handleBookmark = (id: number) => {
    setFeedItems(items => 
      items.map(item => 
        item.id === id ? { ...item, isBookmarked: !item.isBookmarked } : item
      )
    );
  };

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'article': return <Book className="w-4 h-4" />;
      case 'infographic': return <BookmarkPlus className="w-4 h-4" />;
      case 'recipe': return <Apple className="w-4 h-4" />;
      default: return <Book className="w-4 h-4" />;
    }
  };

  const getTimeLabel = (item: typeof feedContent[0]) => {
    if (item.duration) return item.duration;
    if (item.readTime) return item.readTime;
    if (item.cookTime) return item.cookTime;
    return '2 min';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-pink-50 to-purple-100">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-orange-500 to-pink-500 p-6 text-white"
      >
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <h1>Health Feed</h1>
          <div className="w-10 h-10" />
        </div>
        
        <p className="text-orange-100 text-center">
          Personalized content for your health journey
        </p>
      </motion.div>

      <div className="p-6 space-y-6">
        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.key}
                variant={activeCategory === category.key ? 'default' : 'outline'}
                className={`flex items-center space-x-2 whitespace-nowrap ${
                  activeCategory === category.key 
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg' 
                    : category.color
                }`}
                onClick={() => setActiveCategory(category.key)}
              >
                <span>{category.icon}</span>
                <span>{category.label}</span>
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Content Feed */}
        <div className="space-y-4">
          {filteredContent.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start space-x-4">
                  {/* Thumbnail */}
                  <div className="w-20 h-20 bg-gradient-to-r from-orange-200 to-pink-200 rounded-xl flex items-center justify-center text-3xl shadow-md">
                    {item.thumbnail}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getContentIcon(item.type)}
                        <Badge variant="secondary" className="text-xs">
                          {item.type}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {item.language}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="mb-2 leading-tight">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{item.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{getTimeLabel(item)}</span>
                      </div>
                      <span>{item.views}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleLike(item.id)}
                          className={`flex items-center space-x-1 text-sm ${
                            item.isLiked ? 'text-red-500' : 'text-gray-500'
                          }`}
                        >
                          <ThumbsUp className={`w-4 h-4 ${item.isLiked ? 'fill-current' : ''}`} />
                          <span>{item.likes}</span>
                        </motion.button>

                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleBookmark(item.id)}
                          className={`flex items-center space-x-1 text-sm ${
                            item.isBookmarked ? 'text-blue-500' : 'text-gray-500'
                          }`}
                        >
                          <BookmarkPlus className={`w-4 h-4 ${item.isBookmarked ? 'fill-current' : ''}`} />
                          <span>Save</span>
                        </motion.button>

                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          className="flex items-center space-x-1 text-sm text-gray-500"
                        >
                          <Share className="w-4 h-4" />
                          <span>Share</span>
                        </motion.button>
                      </div>

                      <Button 
                        size="sm"
                        className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
                      >
                        {item.type === 'video' ? 'Watch' : 'Read'}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-8"
        >
          <Button 
            variant="outline" 
            className="border-orange-200 text-orange-600 hover:bg-orange-50"
          >
            Load More Content
          </Button>
          <p className="text-sm text-gray-500 mt-2">
            Content personalized based on your health profile
          </p>
        </motion.div>
      </div>
    </div>
  );
}