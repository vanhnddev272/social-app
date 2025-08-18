"use client";

import React from "react";
import Gallery from "react-photo-gallery";

type PostGalleryProps = {
  imageUrls: string[];
};

const getPostPhotosLayout = (urls: string[]) => {
  if (urls.length === 1) {
    return urls.map((src) => ({ src, width: 4, height: 3 }));
  }

  if (urls.length === 3 || urls.length === 4) {
    return [
      { src: urls[0], width: 4, height: 3 },
      ...urls.slice(1).map((src) => ({ src, width: 1, height: 1 })),
    ];
  }

  return urls.map((src) => ({ src, width: 1, height: 1 }));
};

const PostGallery: React.FC<PostGalleryProps> = ({ imageUrls = [] }) => {
  const photos = getPostPhotosLayout(imageUrls);

  return (
    <div className="rounded-lg overflow-hidden">
      <Gallery photos={photos} direction="column" margin={4} />
    </div>
  );
};

export default PostGallery;
