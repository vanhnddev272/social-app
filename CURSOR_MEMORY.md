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
- Use React Query mutations for data updates with optimistic updates
- Implement proper loading states and error handling for mutations
- Handle session expiration with automatic logout and user notifications
- Provide session refresh mechanisms for better user experience

### User Experience

- Use Sonner toast notifications for user feedback (success, error, loading)
- Show loading states during async operations
- Provide immediate visual feedback for user actions
- Use optimistic updates for better perceived performance
- Implement session expiration warnings and auto logout
- Provide session extension options before automatic logout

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
- **CRITICAL**: Never send blob URLs to APIs - always upload images to a service first
- Store File objects separately from preview URLs to maintain proper data flow
- Upload images before creating posts to get proper URLs from the server
- Use FormData for multipart/form-data uploads with proper Content-Type headers
- Implement proper memory management by revoking blob URLs when images are removed
- Show upload progress and handle upload errors gracefully
- Use dedicated upload services (like Cloudinary) for production image handling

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

## Session Management Lessons

### NextAuth Session Configuration

- Use JWT strategy for session management with proper maxAge and updateAge settings
- Configure session callbacks to handle user data properly in both jwt and session callbacks
- Add session update handling in jwt callback with trigger === "update" condition
- Set appropriate session duration (30 days maxAge, 24 hours updateAge)

### Session Expiration Handling

- Use NextAuth's built-in `update()` method from useSession hook for session refresh
- Implement proper session expiration checks with utility functions (isSessionExpired, getTimeUntilExpiry)
- Set up multiple timeout mechanisms: warning timeout (5 minutes before expiry) and auto-logout timeout
- Use periodic interval checks (every minute) as backup for session expiration detection
- Always clear timeouts and intervals in useEffect cleanup to prevent memory leaks
- **CRITICAL**: NextAuth's `update()` method cannot refresh already expired sessions - implement fallback mechanisms
- Create custom API endpoints for session refresh when NextAuth's update fails
- Proactively refresh sessions every 23 hours (before the 24-hour updateAge) to prevent expiration

### User Experience for Session Management

- Show warning toast 5 minutes before session expiry with option to extend session
- Provide clear error messages when session expires
- Use shorter toast durations (5 seconds) for session expiry messages
- Implement automatic redirect to login page on session expiry
- Handle edge cases like loading states and unauthenticated users
- Provide fallback refresh mechanisms when primary refresh fails

### Session Refresh Implementation

- Use NextAuth's `update()` method as primary refresh mechanism
- Implement fallback API endpoint (`/api/auth/refresh`) for when update() fails
- Handle session update failures gracefully with proper error messages
- Update session expiration times after successful refresh
- Ensure session refresh updates the UI immediately
- **IMPORTANT**: Always check if session is expired before attempting refresh

### Code Organization for Session Logic

- Keep session expiration logic in dedicated hooks (useSessionExpiration)
- Separate session utility functions in lib/auth.ts
- Use proper TypeScript types for session data
- Implement proper cleanup in useEffect dependencies array
- Create dedicated API routes for session management operations

### Handling Expired Sessions

- **Key Insight**: Once a session is expired, NextAuth's `update()` method will not work
- Implement proactive session refresh before expiration (every 23 hours)
- Use custom API endpoints as fallback when NextAuth refresh fails
- Always check session expiration status before attempting refresh operations
- Provide clear user feedback when session refresh fails
- Implement graceful degradation: try NextAuth update first, then custom API, then logout

### Fixing Session Expiration After Login

- **CRITICAL ISSUE**: After fresh login, session expiration time might not be updated immediately
- Add initialization delay (1 second) before checking session expiration to allow proper session setup
- Use `hasInitialized` state to prevent immediate expiration checks after login
- Implement session age validation to distinguish between truly expired sessions and fresh logins
- Add comprehensive debug logging to track session expiration issues
- Ensure NextAuth JWT callback properly sets expiration time on login and session updates
- **Key Fix**: Check if session age is within 24 hours before considering it expired after login

### Debugging Session Issues

- Add debug logging to track session expiration calculations
- Log session age, expiration times, and validation checks
- Use `debugSession()` utility to inspect session state
- Monitor console logs for session expiration hook behavior
- Track initialization states and timing issues
