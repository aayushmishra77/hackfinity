# HealthBridge - Rural Health Platform

A comprehensive Next.js application featuring a **Health Feed** and **Book Appointment** workflow, both sharing a consistent, modern design. Built for rural health communities with mobile-first responsiveness and elegant animations.

## ✨ Features

### 🏥 Health Feed
- **Stories Strip**: Horizontally scrollable with circular thumbnails
- **Story Viewer**: Fullscreen experience with swipe/keyboard navigation
- **Posts Feed**: Support for images, videos, and carousels
- **Interactions**: Like, comment, share with live counts
- **Infinite Scroll**: Optimized loading with virtualization
- **Offline Support**: Network status monitoring and caching

### 📅 Book Appointment
- **Patient Selection**: Searchable dropdown with filters
- **Date & Time Picker**: Interactive calendar with availability
- **Time Slot Grid**: Real-time conflict detection
- **Form Validation**: Step-by-step with instant feedback
- **Appointment Summary**: Clear overview before booking

### 🎨 Design System
- **Mobile-First**: Fully responsive across all devices
- **Glassmorphism**: Modern UI with backdrop blur effects
- **Micro-Interactions**: Smooth transitions and hover states
- **Accessibility**: ARIA labels, keyboard navigation, focus trapping
- **Performance**: Lazy loading, code splitting, optimized images

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ with TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui primitives
- **State Management**: Zustand stores
- **Animations**: Framer Motion
- **Forms**: React Hook Form with validation
- **Icons**: Lucide React
- **Images**: Unsplash integration
- **Notifications**: Sonner toasts

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd healthbridge

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

## 🔧 Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/healthbridge
MONGODB_DB=healthbridge

# Authentication
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

# External APIs
UNSPLASH_ACCESS_KEY=your-unsplash-key
```

## 🏗️ Project Structure

```
├── components/
│   ├── health-feed/
│   │   ├── HealthFeed.tsx          # Main feed component
│   │   ├── StoryStrip.tsx          # Horizontal stories
│   │   ├── StoryViewer.tsx         # Fullscreen story modal
│   │   ├── PostCard.tsx            # Individual post
│   │   ├── MediaCarousel.tsx       # Image/video carousel
│   │   └── ActionBar.tsx           # Like/comment/share
│   ├── appointments/
│   │   ├── BookAppointment.tsx     # Main booking flow
│   │   ├── PatientSelector.tsx     # Patient search/select
│   │   ├── DateTimePicker.tsx      # Calendar interface
│   │   └── TimeSlotGrid.tsx        # Available time slots
│   └── ui/                         # shadcn/ui components
├── stores/
│   ├── useFeedStore.ts            # Feed state management
│   └── useAppointmentStore.ts     # Appointment state
├── types/
│   └── index.ts                   # TypeScript interfaces
├── styles/
│   └── globals.css                # Tailwind v4 configuration
└── lib/
    └── api/                       # API utilities
```

## 🚀 Key Components

### Health Feed

#### StoryStrip
```tsx
// Horizontal scrollable stories with auto-scroll to unviewed
<StoryStrip onStoryClick={handleStoryClick} />
```

#### StoryViewer
```tsx
// Fullscreen modal with keyboard navigation
<StoryViewer
  stories={stories}
  initialIndex={selectedIndex}
  isOpen={isOpen}
  onClose={onClose}
/>
```

#### PostCard
```tsx
// Individual post with media support
<PostCard
  post={post}
  isVisible={isInViewport}
/>
```

### Book Appointment

#### BookAppointment
```tsx
// Multi-step booking workflow
<BookAppointment
  user={currentUser}
  onBack={onBack}
/>
```

#### PatientSelector
```tsx
// Searchable patient list
<PatientSelector />
```

#### TimeSlotGrid
```tsx
// Available time slots with conflict detection
<TimeSlotGrid />
```

## 🔄 State Management

### Feed Store (Zustand)
```typescript
interface FeedState {
  stories: Story[];
  posts: Post[];
  isLoading: boolean;
  hasMore: boolean;
  
  // Actions
  refreshFeed: () => Promise<void>;
  loadMorePosts: () => Promise<void>;
  likePost: (postId: string) => void;
  markStoryAsViewed: (storyId: string) => void;
}
```

### Appointment Store (Zustand)
```typescript
interface AppointmentState {
  appointments: Appointment[];
  patients: User[];
  timeSlots: Record<string, TimeSlot[]>;
  
  // Actions
  createAppointment: (data: AppointmentFormData) => Promise<ApiResponse>;
  loadPatients: () => Promise<void>;
  checkTimeSlotConflict: (date: Date, time: string) => boolean;
}
```

## 🎯 API Routes (Mock Implementation)

```typescript
// /api/appointments
POST /api/appointments          # Create appointment
GET  /api/appointments          # List appointments
PUT  /api/appointments/:id      # Update appointment

// /api/patients
GET  /api/patients              # List patients
GET  /api/patients/:id          # Get patient details

// /api/feed
GET  /api/feed/stories          # Get stories
GET  /api/feed/posts            # Get posts with pagination
POST /api/feed/posts/:id/like   # Like/unlike post
```

## 📱 Mobile Experience

- **Bottom Navigation**: Easy thumb navigation on mobile
- **Touch Gestures**: Swipe support for stories and carousels
- **Responsive Design**: Optimized layouts for all screen sizes
- **Performance**: Lazy loading and intersection observers

## ♿ Accessibility

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Comprehensive screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Proper focus trapping in modals
- **Color Contrast**: WCAG AA compliant color schemes

## 🚀 Performance Optimizations

- **Code Splitting**: Dynamic imports for heavy components
- **Image Optimization**: Next.js Image component with lazy loading
- **Virtual Scrolling**: Efficient rendering of long lists
- **Intersection Observer**: Smart loading of content
- **Debounced Search**: Optimized search functionality

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Run accessibility tests
npm run test:a11y

# Run performance tests
npm run test:perf
```

## 📈 Monitoring

- **Error Tracking**: Sentry integration
- **Performance**: Web Vitals monitoring
- **Analytics**: User interaction tracking
- **Health Checks**: API endpoint monitoring

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Docker
```bash
docker build -t healthbridge .
docker run -p 3000:3000 healthbridge
```

### Environment-specific builds
```bash
# Production build
npm run build

# Development with hot reload
npm run dev

# Preview production build locally
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the component library
- [Unsplash](https://unsplash.com/) for high-quality images
- [Lucide](https://lucide.dev/) for beautiful icons
- [Framer Motion](https://www.framer.com/motion/) for smooth animations

---

Built with ❤️ for rural health communities