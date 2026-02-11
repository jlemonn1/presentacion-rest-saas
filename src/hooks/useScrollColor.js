import { useState, useEffect } from 'react';

const interpolateColor = (color1, color2, factor) => {
  const result = color1.slice(1).match(/.{2}/g).map((hex, i) => {
    const val1 = parseInt(hex, 16);
    const val2 = parseInt(color2.slice(1).match(/.{2}/g)[i], 16);
    const val = Math.round(val1 + (val2 - val1) * factor);
    return val.toString(16).padStart(2, '0');
  });
  return `#${result.join('')}`;
};

const colors = {
  black: '#0a0a0a',
  burgundy: '#4a0e0e',
  burgundyLight: '#6b1a1a',
  garnet: '#8b2635',
  garnetLight: '#a62c3d'
};

export const useScrollColor = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentColor, setCurrentColor] = useState(colors.black);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
      setScrollProgress(progress);

      let newColor;
      if (progress < 0.25) {
        newColor = interpolateColor(colors.black, colors.burgundy, progress * 4);
      } else if (progress < 0.5) {
        newColor = interpolateColor(colors.burgundy, colors.burgundyLight, (progress - 0.25) * 4);
      } else if (progress < 0.75) {
        newColor = interpolateColor(colors.burgundyLight, colors.garnet, (progress - 0.5) * 4);
      } else {
        newColor = interpolateColor(colors.garnet, colors.garnetLight, (progress - 0.75) * 4);
      }
      setCurrentColor(newColor);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollProgress, currentColor, colors };
};

export default useScrollColor;
