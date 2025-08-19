# Cursor Memory - Social App Project

## Profile Page Implementation Lessons

### Type System Best Practices

- When importing types with the same name as components, use aliasing: `import { ProfileStats as ProfileStatsType }`
- Always define proper TypeScript interfaces for complex data structures
- Use optional properties (`bio?: string`) for fields that may not always be present

### Component Architecture

- Break down complex pages into smaller, focused components (ProfileHeader, ProfileStats, ProfilePosts)
- Use container components to manage data and state, pass props to presentational components
- Keep components pure and focused on a single responsibility

### UI/UX Patterns

- Use responsive design with Tailwind's responsive prefixes (md:, lg:)
- Implement proper loading states and empty states for better user experience
- Use consistent spacing and typography hierarchy
- Include hover effects and transitions for interactive elements

### Data Management

- Use NextAuth session data for user information
- Provide fallback values for optional user data
- Mock data is useful for development, but should be clearly marked as such

### Code Organization

- Group related components in feature-specific folders (profile/, feed/, etc.)
- Use consistent naming conventions across components
- Export components as default exports for cleaner imports
- Organize utility functions by category in `src/lib/` with dedicated folders (format/, validation/, etc.)
- Use index files for clean imports: `import { formatNumber } from "@/lib/format"`
- Keep `src/lib/utils.ts` for general utility functions like `cn()`

### Accessibility

- Always provide alt text for images
- Use semantic HTML elements
- Ensure proper color contrast with text-muted-foreground for secondary text

## Feed Implementation Lessons

### API Service Architecture

- Create dedicated service files for each feature domain (feed.ts, auth.ts, etc.)
- Use axios instance with interceptors for consistent API calls
- Implement proper error handling and loading states
- Use TypeScript interfaces for API payloads and responses

### State Management Patterns

- Use local state for component-specific data (loading, error states)
- Implement optimistic updates for better UX (like posts immediately)
- Handle both append and replace operations for pagination
- Use proper state updates with functional updates when needed

### Component Props Design

- Use optional props with proper TypeScript interfaces
- Pass callback functions for parent-child communication
- Use Partial<T> for update operations to allow partial data updates
- Implement proper prop drilling for complex state updates

### User Experience Best Practices

- Show loading states during API calls
- Implement error boundaries and retry mechanisms
- Use confirmation dialogs for destructive actions
- Provide visual feedback for user interactions (likes, comments)
- Handle empty states gracefully

### Image Handling

- Support multiple image uploads with preview
- Implement image removal functionality
- Use proper file input handling with accept attributes
- Consider image optimization and compression for production

### Pagination Implementation

- Use page-based pagination with load more functionality
- Track hasMore state to show/hide load more button
- Implement proper loading states for pagination
- Handle edge cases (no more data, empty responses)

### Error Handling Strategy

- Catch errors at the service level
- Provide user-friendly error messages
- Implement retry mechanisms for failed requests
- Log errors for debugging while showing user-friendly messages
