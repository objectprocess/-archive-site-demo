import React, { useEffect, useState, useRef } from 'react';

interface BookGalleryProps {
  bookTitle: string;
  currentIndex: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const BookGallery: React.FC<BookGalleryProps> = ({ bookTitle, currentIndex, onIndexChange, onClose }) => {
  const [imagePaths, setImagePaths] = useState<string[]>([]);
  const [isTurning, setIsTurning] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const galleryRef = useRef<HTMLDivElement>(null);

  // Load images
  useEffect(() => {
    const allImages = import.meta.glob(
      '/src/assets/book images/**/*.{jpg,png,webp}',
      { eager: true, as: 'url' }
    );

    const filteredPaths = Object.entries(allImages)
      .filter(([path]) => path.includes(`/${bookTitle}/`))
      .map(([, url]) => url as string)
      .sort((a, b) => {
        const numA = parseInt(a.match(/\((\d+)\)/)?.[1] || '0');
        const numB = parseInt(b.match(/\((\d+)\)/)?.[1] || '0');
        return numA - numB;
      });

    setImagePaths(filteredPaths);
  }, [bookTitle]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTurning) return;
      
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, imagePaths.length, isTurning]);

  const handleNext = () => {
    if (isTurning || currentIndex >= imagePaths.length - 2) return;
    setDirection('forward');
    setIsTurning(true);
    
    setTimeout(() => {
      onIndexChange(currentIndex + 2);
      setIsTurning(false);
    }, 600);
  };

  const handlePrevious = () => {
    if (isTurning || currentIndex === 0) return;
    setDirection('backward');
    setIsTurning(true);
    
    setTimeout(() => {
      onIndexChange(Math.max(0, currentIndex - 2));
      setIsTurning(false);
    }, 600);
  };

  if (imagePaths.length === 0) {
    return <div>No images found for "{bookTitle}".</div>;
  }

  return (
    <div className="book-gallery" ref={galleryRef}>
      <div className="spread-container-wrapper">
        <button 
          className="nav-button prev-button"
          onClick={handlePrevious} 
          disabled={currentIndex === 0}
        >
          ←
        </button>
        
        <div className={`spread-container ${isTurning ? (direction === 'forward' ? 'turning' : 'turning-previous') : ''}`}>
          <img
            src={imagePaths[currentIndex]}
            className="gallery-page left-page"
            alt={`${bookTitle} - Page ${currentIndex + 1}`}
          />
          
          {currentIndex + 1 < imagePaths.length && (
            <img
              src={imagePaths[currentIndex + 1]}
              className="gallery-page right-page"
              alt={`${bookTitle} - Page ${currentIndex + 2}`}
            />
          )}
        </div>

        <button
          className="nav-button next-button"
          onClick={handleNext}
          disabled={currentIndex >= imagePaths.length - 2}
        >
          →
        </button>
      </div>
    </div>
  );
};

export default BookGallery;
