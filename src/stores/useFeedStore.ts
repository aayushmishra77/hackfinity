import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { User, Story, Post, Comment, StoryViewState } from '../types';

interface FeedState {
  // Stories
  stories: Story[];
  currentStory: Story | null;
  storyViewState: StoryViewState;
  
  // Posts
  posts: Post[];
  currentPage: number;
  hasMore: boolean;
  isLoading: boolean;
  
  // Comments
  comments: Record<string, Comment[]>;
  
  // Actions
  setStories: (stories: Story[]) => void;
  setCurrentStory: (story: Story | null) => void;
  updateStoryViewState: (state: Partial<StoryViewState>) => void;
  markStoryAsViewed: (storyId: string) => void;
  
  setPosts: (posts: Post[]) => void;
  addPosts: (posts: Post[]) => void;
  updatePost: (postId: string, updates: Partial<Post>) => void;
  likePost: (postId: string) => void;
  unlikePost: (postId: string) => void;
  
  setComments: (postId: string, comments: Comment[]) => void;
  addComment: (postId: string, comment: Comment) => void;
  likeComment: (postId: string, commentId: string) => void;
  
  loadMorePosts: () => Promise<void>;
  refreshFeed: () => Promise<void>;
  
  // Loading states
  setLoading: (loading: boolean) => void;
}

// Mock data generator
const generateMockStories = (): Story[] => [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Dr. Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      role: 'health-worker',
      phone: '+91-9876543210',
      language: 'hindi'
    },
    media: [
      {
        id: '1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=600&fit=crop',
        alt: 'Health tip about diabetes management'
      }
    ],
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    viewCount: 145,
    isViewed: false
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Ravi Kumar',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      role: 'user',
      phone: '+91-9876543211',
      language: 'hindi'
    },
    media: [
      {
        id: '2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop',
        alt: 'Morning exercise routine'
      }
    ],
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    viewCount: 89,
    isViewed: true
  }
];

const generateMockPosts = (): Post[] => [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Dr. Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      role: 'health-worker',
      phone: '+91-9876543210',
      language: 'hindi'
    },
    content: '5 simple tips to manage diabetes effectively. Remember, small changes lead to big improvements! 💪',
    media: [
      {
        id: '1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop',
        alt: 'Diabetes management infographic'
      }
    ],
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    likes: 24,
    comments: 8,
    shares: 5,
    isLiked: false,
    tags: ['diabetes', 'health-tips', 'lifestyle']
  },
  {
    id: '2',
    user: {
      id: '3',
      name: 'ASHA Worker Sunita',
      avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face',
      role: 'health-worker',
      phone: '+91-9876543212',
      language: 'hindi'
    },
    content: 'Today I visited 15 families in our village for routine health checkups. Community health is our priority! 🏥❤️',
    media: [
      {
        id: '2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
        alt: 'ASHA worker conducting health checkup'
      },
      {
        id: '3',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=400&fit=crop',
        alt: 'Village health camp'
      }
    ],
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 67,
    comments: 12,
    shares: 8,
    isLiked: true,
    tags: ['community-health', 'asha-worker', 'rural-health']
  }
];

export const useFeedStore = create<FeedState>()(
  devtools(
    (set, get) => ({
      // Initial state
      stories: [],
      currentStory: null,
      storyViewState: {
        currentStoryIndex: 0,
        currentMediaIndex: 0,
        isPlaying: false,
        progress: 0
      },
      posts: [],
      currentPage: 1,
      hasMore: true,
      isLoading: false,
      comments: {},

      // Story actions
      setStories: (stories) => set({ stories }),
      
      setCurrentStory: (story) => set({ currentStory: story }),
      
      updateStoryViewState: (state) => 
        set((prev) => ({
          storyViewState: { ...prev.storyViewState, ...state }
        })),
      
      markStoryAsViewed: (storyId) =>
        set((state) => ({
          stories: state.stories.map((story) =>
            story.id === storyId ? { ...story, isViewed: true } : story
          )
        })),

      // Post actions
      setPosts: (posts) => set({ posts }),
      
      addPosts: (newPosts) =>
        set((state) => ({
          posts: [...state.posts, ...newPosts]
        })),
      
      updatePost: (postId, updates) =>
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === postId ? { ...post, ...updates } : post
          )
        })),
      
      likePost: (postId) =>
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === postId
              ? { ...post, likes: post.likes + 1, isLiked: true }
              : post
          )
        })),
      
      unlikePost: (postId) =>
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === postId
              ? { ...post, likes: post.likes - 1, isLiked: false }
              : post
          )
        })),

      // Comment actions
      setComments: (postId, comments) =>
        set((state) => ({
          comments: { ...state.comments, [postId]: comments }
        })),
      
      addComment: (postId, comment) =>
        set((state) => ({
          comments: {
            ...state.comments,
            [postId]: [...(state.comments[postId] || []), comment]
          }
        })),
      
      likeComment: (postId, commentId) =>
        set((state) => ({
          comments: {
            ...state.comments,
            [postId]: state.comments[postId]?.map((comment) =>
              comment.id === commentId
                ? { ...comment, likes: comment.likes + 1, isLiked: true }
                : comment
            ) || []
          }
        })),

      // Async actions
      loadMorePosts: async () => {
        const { currentPage, hasMore, isLoading } = get();
        if (isLoading || !hasMore) return;

        set({ isLoading: true });
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate loading more posts
        const newPosts = generateMockPosts().map(post => ({
          ...post,
          id: `${post.id}-page-${currentPage + 1}`
        }));
        
        set((state) => ({
          posts: [...state.posts, ...newPosts],
          currentPage: currentPage + 1,
          hasMore: currentPage < 3, // Simulate having 3 pages max
          isLoading: false
        }));
      },
      
      refreshFeed: async () => {
        set({ isLoading: true });
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const newStories = generateMockStories();
        const newPosts = generateMockPosts();
        
        set({
          stories: newStories,
          posts: newPosts,
          currentPage: 1,
          hasMore: true,
          isLoading: false
        });
      },
      
      setLoading: (loading) => set({ isLoading: loading })
    }),
    {
      name: 'feed-store'
    }
  )
);