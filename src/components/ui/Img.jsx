import { useState } from 'react';
import { unsplash, unsplashSrcSet } from '../../lib/images';

/**
 * Optimised image: responsive srcSet, lazy loading, async decoding,
 * fade-in on load and a branded fallback if the image fails.
 */
export default function Img({
  src,
  alt,
  width = 1200,
  sizes = '100vw',
  priority = false,
  className = '',
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-[linear-gradient(135deg,#efe6da,#e3d3c0)] ${className}`}
      />
    );
  }

  return (
    <img
      src={unsplash(src, width)}
      srcSet={unsplashSrcSet(src)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...rest}
    />
  );
}
