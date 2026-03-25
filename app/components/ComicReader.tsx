import { useState, useEffect, useRef } from 'react';
import { Slider } from '@/components/ui/slider';
import { ToastProvider, toast } from '@/components/ui/use-toast';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sun, Moon, Palette, BookOpen, Bookmark, Reset, Maximize, Minimize, ArrowLeftRight, Zap, LayoutGrid } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ComicReaderProps {
  comicId: number;
  onClose?: () => void;
}

export const ComicReader = ({ comicId, onClose }: ComicReaderProps) => {
  const router = useRouter();
  const [scale, setScale] = useState(1); // zoom level
  const [bgColor, setBgColor] = useState<'white' | 'black'>('white');
  const [isVertical, setIsVertical] = useState(true); // true for vertical scroll, false for horizontal
  const [isAutoScroll, setIsAutoScroll] = useState(false);
  const [autoScrollSpeed, setAutoScrollSpeed] = useState(1); // 1-5
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<NodeJS.Timeout | null>(null);

  // Simulated comic pages (in a real app, these would be actual images)
  const comicPages = [
    '/images/comic1-page1.jpg',
    '/images/comic1-page2.jpg',
    '/images/comic1-page3.jpg',
    '/images/comic1-page4.jpg',
    '/images/comic1-page5.jpg',
    '/images/comic1-page6.jpg',
    '/images/comic1-page7.jpg',
    '/images/comic1-page8.jpg',
    '/images/comic1-page9.jpg',
    '/images/comic1-page10.jpg'
  ];

  const totalPages = comicPages.length;

  // Handle zoom
  const handleZoomIn = () => {
    setScale(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev - 0.25, 0.5));
  };

  const handleResetZoom = () => {
    setScale(1);
  };

  // Handle background color
  const handleBgColorChange = (value: 'white' | 'black') => {
    setBgColor(value);
  };

  // Handle scroll direction
  const handleScrollDirectionChange = () => {
    setIsVertical(!isVertical);
    // Reset auto-scroll when changing direction
    if (isAutoScroll) {
      setIsAutoScroll(false);
    }
  };

  // Handle auto-scroll
  const handleAutoScrollToggle = () => {
    setIsAutoScroll(!isAutoScroll);
    if (isAutoScroll && containerRef.current) {
      startAutoScroll();
    } else {
      stopAutoScroll();
    }
  };

  const handleAutoScrollSpeedChange = (value: number) => {
    setAutoScrollSpeed(value);
    if (isAutoScroll) {
      stopAutoScroll();
      startAutoScroll();
    }
  };

  const startAutoScroll = () => {
    if (!containerRef.current) return;
    
    const scrollAmount = isVertical ? containerRef.current.scrollHeight : containerRef.current.scrollWidth;
    const clientAmount = isVertical ? containerRef.current.clientHeight : containerRef.current.clientWidth;
    const scrollableAmount = scrollAmount - clientAmount;
    
    if (scrollableAmount <= 0) return;
    
    const speed = 50 - (autoScrollSpeed * 8); // Higher speed = lower delay
    const interval = Math.max(10, speed); // Minimum 10ms
    
    autoScrollRef.current = setInterval(() => {
      if (isVertical) {
        containerRef.current.scrollTop += 2;
        if (containerRef.current.scrollTop >= scrollableAmount) {
          containerRef.current.scrollTop = 0;
        }
      } else {
        containerRef.current.scrollLeft += 2;
        if (containerRef.current.scrollLeft >= scrollableAmount) {
          containerRef.current.scrollLeft = 0;
        }
      }
    }, interval);
  };

  const stopAutoScroll = () => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current);
      autoScrollRef.current = null;
    }
  };

  // Handle fullscreen
  const handleToggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (isFullscreen) {
      document.exitFullscreen();
    } else {
      containerRef.current?.requestFullscreen();
    }
  };

  // Handle jump to page
  const handleJumpToPage = (page: number) => {
    if (isVertical && containerRef.current) {
      const pageHeight = containerRef.current.scrollHeight / totalPages;
      containerRef.current.scrollTop = page * pageHeight;
    } else if (!isVertical && containerRef.current) {
      const pageWidth = containerRef.current.scrollWidth / totalPages;
      containerRef.current.scrollLeft = page * pageWidth;
    }
  };

  // Handle bookmark (current scroll position)
  const [bookmark, setBookmark] = useState(0);
  
  const handleBookmark = () => {
    let bookmarkPercent = 0;
    if (isVertical && containerRef.current) {
      bookmarkPercent = containerRef.current.scrollTop / (containerRef.current.scrollHeight - containerRef.current.clientHeight);
    } else if (!isVertical && containerRef.current) {
      bookmarkPercent = containerRef.current.scrollLeft / (containerRef.current.scrollWidth - containerRef.current.clientWidth);
    }
    bookmarkPercent = Math.max(0, Math.min(1, bookmarkPercent));
    setBookmark(bookmarkPercent);
    toast({
      title: "Bookmarked",
      description: `Position saved`,
    });
  };

  const handleJumpToBookmark = () => {
    if (bookmark > 0 && containerRef.current) {
      if (isVertical) {
        containerRef.current.scrollTop = bookmark * (containerRef.current.scrollHeight - containerRef.current.clientHeight);
      } else {
        containerRef.current.scrollLeft = bookmark * (containerRef.current.scrollWidth - containerRef.current.clientWidth);
      }
    }
  };

  // Reset settings
  const handleResetSettings = () => {
    setScale(1);
    setBgColor('white');
    setIsVertical(true);
    setIsAutoScroll(false);
    setAutoScrollSpeed(1);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
      containerRef.current.scrollLeft = 0;
    }
    setBookmark(0);
  };

  // Simulate loading delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Cleanup auto-scroll on unmount
  useEffect(() => {
    return () => {
      stopAutoScroll();
    };
  }, []);

  // Calculate background color class
  const getBgColorClass = () => {
    return bgColor === 'white' ? 'bg-white' : 'bg-gray-900';
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <ToastProvider>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <div className={`relative w-full max-w-[90vw] h-full max-h-[90vh] ${isFullscreen ? 'h-screen w-screen' : ''} rounded-lg shadow-2xl ${getBgColorClass()} overflow-hidden`}>
          {/* Toolbar */}
          <div className="flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-sm border-b">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose || () => router.back()}
              aria-label="Close"
            >
              <Moon className="h-4 w-4" />
            </Button>
            
            <div className="flex-1 flex items-center justify-center">
              <h2 className="text-center text-lg font-medium">Reading</h2>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              >
                {isFullscreen ? <Sun className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden relative">
            <div 
              ref={containerRef}
              className={`flex overflow-auto h-full touch-pinch-zoom ${isVertical ? 'flex-col' : 'flex-row'} snap-${isVertical ? 'y' : 'x'} snap-mandatory`}
              style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
              onWheel={e => {
                // Prevent scrolling when zoomed in
                if (scale > 1) {
                  e.preventDefault();
                }
              }}
            >
              {comicPages.map((page, index) => (
                <div 
                  key={index} 
                  className={`flex-shrink-0 w-full ${isVertical ? 'h-full' : ''} flex items-center justify-center bg-center bg-cover`}
                  style={{
                    backgroundImage: `url(${page})`,
                    width: isVertical ? '100%' : `${100 / totalPages}%`,
                    height: isVertical ? `${100 / totalPages}%` : '100%',
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat'
                  }}
                >
                  {/* Page number overlay */}
                  <div className="text-white text-sm bg-black/50 px-2 py-1 rounded">
                    {index + 1}/{totalPages}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom toolbar */}
          <div className="flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-sm border-t">
            {/* Position indicator */}
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Position: </span>
              <span id="position-indicator">0%</span>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-4">
              {/* Zoom controls */}
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={handleZoomOut}
                  aria-label="Zoom out"
                  disabled={scale <= 0.5}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="font-mono">{Math.round(scale * 100)}%</span>
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={handleZoomIn}
                  aria-label="Zoom in"
                  disabled={scale >= 3}
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={handleResetZoom}
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>

              {/* Background color */}
              <div className="relative">
                <DropdownMenu 
                  align="end" 
                  className="w-48"
                >
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="p-0">
                      {bgColor === 'white' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="p-2">
                    <DropdownMenuRadioGroup 
                      value={bgColor} 
                      onValueChange={handleBgColorChange}
                      className="space-y-1"
                    >
                      <DropdownMenuRadioItem value="white">
                        White
                      </DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="black">
                        Black
                      </DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Scroll direction */}
              <Button 
                variant="outline" 
                size="icon" 
                onClick={handleScrollDirectionChange}
                aria-label={isVertical ? 'Horizontal scroll' : 'Vertical scroll'}
              >
                {isVertical ? <ArrowLeftRight className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
              </Button>

              {/* Auto-scroll */}
              <div className="relative">
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={handleAutoScrollToggle}
                  aria-label={isAutoScroll ? 'Stop auto-scroll' : 'Start auto-scroll'}
                >
                  {isAutoScroll ? <Zap className="h-4 w-4" /> : <Zap className="h-4 w-4 opacity-50" />}
                </Button>
                {isAutoScroll && (
                  <DropdownMenu 
                    align="end" 
                    className="w-48"
                  >
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon" className="p-0">
                        <Zap className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="p-2">
                      <div className="space-y-2">
                        <label className="text-xs font-medium block mb-1">Speed:</label>
                        <Slider 
                          defaultValue={autoScrollSpeed} 
                          onValueChange={handleAutoScrollSpeedChange}
                          min={1}
                          max={5}
                          step={1}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs">
                          <span>Slow</span>
                          <span>Fast</span>
                        </div>
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>

              {/* Bookmark */}
              <Button 
                variant="outline" 
                size="icon" 
                onClick={handleBookmark}
                aria-label="Bookmark"
              >
                <Bookmark className="h-4 w-4" />
              </Button>

              {/* Jump to bookmark */}
              {bookmark > 0 && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={handleJumpToBookmark}
                  aria-label="Jump to bookmark"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}

              {/* Reset */}
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleResetSettings}
                aria-label="Reset settings"
              >
                <Reset className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
};

// Helper icons (simplified)
const Minus = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
  </svg>
);

const Plus = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v7M12 12l5-5m-5 5L7 7" />
  </svg>
);

const RotateCcw = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 006 0z" />
  </svg>
);

const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);