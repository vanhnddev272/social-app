"use client";

import React from "react";
import Gallery from "react-photo-gallery";

type PostGalleryProps = {
  imageUrls: string[];
};

const getPostPhotosLayout = (urls: string[]) => {
  if (urls.length === 1) {
    // For single images, use a more square-ish aspect ratio to avoid cropping
    return urls.map((src) => ({ src, width: 3, height: 4 }));
  }

  if (urls.length === 2) {
    // For 2 images, display side by side
    return urls.map((src) => ({ src, width: 2, height: 3 }));
  }

  if (urls.length === 3 || urls.length === 4) {
    return [
      { src: urls[0], width: 4, height: 3 },
      ...urls.slice(1).map((src) => ({ src, width: 1, height: 1 })),
    ];
  }

  // For 5+ images, use square format
  return urls.map((src) => ({ src, width: 1, height: 1 }));
};

const PostGallery: React.FC<PostGalleryProps> = ({ imageUrls = [] }) => {
  const photos = getPostPhotosLayout(imageUrls);
  const direction = imageUrls.length > 1 ? "column" : "row";

  return (
    <div className="rounded-lg overflow-hidden">
      <Gallery photos={photos} direction={direction} margin={4} />
    </div>
  );
};

export default PostGallery;
