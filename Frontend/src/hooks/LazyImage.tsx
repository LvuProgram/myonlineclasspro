import { ImgHTMLAttributes } from 'react';
import { useIntersectionObserver } from './useIntersectionObserver';

interface LazyImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  placeholder?: string;
}

export const LazyImage = ({ src, alt, placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3C/svg%3E', ...props }: LazyImageProps) => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <img
      ref={ref}
      src={isVisible ? src : placeholder}
      alt={alt}
      loading="lazy"
      {...props}
    />
  );
};
