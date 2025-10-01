import { lazy } from "react";

// Lazy load heavy components
export const LazyPostGallery = lazy(() => import("../post/PostImages"));
export const LazyProfileHeader = lazy(() => import("../profile/ProfileHeader"));
export const LazyEditProfileModal = lazy(
  () => import("../profile/EditProfileModal")
);
export const LazyRightSidebar = lazy(() => import("../layout/RightSideBar"));

// Lazy load pages
export const LazyDashboard = lazy(() => import("../../app/dashboard/page"));
export const LazySettings = lazy(
  () => import("../../app/(protected)/settings/page")
);

// Lazy load heavy libraries
export const LazyTypeWriter = lazy(() => import("../common/TypeWriter"));
export const LazyCursorRipple = lazy(() => import("../common/CursorRipple"));
