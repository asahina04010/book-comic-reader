import { useState, useEffect, useRef } from 'react';
import { Slider } from '@/components/ui/slider';
import { ToastProvider, toast } from '@/components/ui/use-toast';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sun, Moon, Palette, BookOpen, Bookmark, Reset } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface BookReaderProps {
  bookId: number;
  onClose?: () => void;
}

export const BookReader = ({ bookId, onClose }: BookReaderProps) => {
  const router = useRouter();
  const [fontSize, setFontSize] = useState(16); // default 16px
  const [bgColor, setBgColor] = useState<'white' | 'sepia' | 'black'>('white');
  const [isScrollMode, setIsScrollMode] = useState(true); // true for scroll, false for page-turn
  const [currentPage, setCurrentPage] = useState(0);
  const [bookmark, setBookmark] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulated book content (in a real app, this would come from an API or EPUB parsing)
  const bookContent = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.

  Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?`;

  // Split content into pages (simplified - in reality, this would be more complex)
  const pages = bookContent.split('\n\n').filter(Boolean);
  const totalPages = pages.length;

  // Handle font size change
  const handleFontSizeChange = (value: number) => {
    setFontSize(value);
  };

  // Handle background color change
  const handleBgColorChange = (value: 'white' | 'sepia' | 'black') => {
    setBgColor(value);
  };

  // Handle scroll mode toggle
  const handleScrollModeToggle = () => {
    setIsScrollMode(!isScrollMode);
    if (!isScrollMode) {
      // Reset to current page when switching to page-turn mode
      setCurrentPage(Math.min(currentPage, totalPages - 1));
    }
  };

  // Handle page navigation (for page-turn mode)
  const goToPreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  // Handle bookmark
  const handleBookmark = () => {
    setBookmark(currentPage);
    toast({
      title: "Bookmarked",
      description: `Page ${currentPage + 1} bookmarked`,
    });
  };

  // Handle jump to bookmark
  const handleJumpToBookmark = () => {
    if (bookmark !== currentPage) {
      setCurrentPage(bookmark);
    }
  };

  // Handle fullscreen toggle
  const handleToggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (isFullscreen) {
      document.exitFullscreen();
    } else {
      containerRef.current?.requestFullscreen();
    }
  };

  // Reset settings
  const handleResetSettings = () => {
    setFontSize(16);
    setBgColor('white');
    setIsScrollMode(true);
    setCurrentPage(0);
  };

  // Simulate loading delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Calculate text color based on background
  const getTextColor = () => {
    switch (bgColor) {
      case 'white': return 'text-gray-900';
      case 'sepia': return 'text-gray-800';
      case 'black': return 'text-gray-100';
      default: return 'text-gray-900';
    }
  };

  // Calculate background color class
  const getBgColorClass = () => {
    switch (bgColor) {
      case 'white': return 'bg-white';
      case 'sepia': return 'bg-[rgb(250,240,230)]';
      case 'black': return 'bg-gray-900';
      default: return 'bg-white';
    }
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
        <div className={`relative w-full max-w-xl h-full max-h-[90vh] ${isFullscreen ? 'h-screen w-screen' : ''} rounded-lg shadow-2xl ${getBgColorClass()} ${getTextColor()} overflow-hidden`}>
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
                {isFullscreen ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden relative">
            {isScrollMode ? (
              // Scroll mode
              <div 
                ref={containerRef}
                className="p-6 overflow-y-auto h-full"
                onScroll={e => {
                  // Update progress based on scroll position
                  const scrollTop = e.currentTarget.scrollTop;
                  const scrollHeight = e.currentTarget.scrollHeight;
                  const clientHeight = e.currentTarget.clientHeight;
                  const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
                  setCurrentPage(Math.floor((scrollPercent / 100) * (totalPages - 1)));
                }}
              >
                <div 
                  className="prose prose-lg max-w-none"
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {bookContent}
                </div>
              </div>
            ) : (
              // Page-turn mode
              <div className="flex h-full">
                {/* Previous page button */}
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={goToPreviousPage}
                  aria-label="Previous page"
                  className="flex-shrink-0 p-2"
                  disabled={currentPage === 0}
                >
                  <BookOpen className="h-4 w-4" />
                </Button>

                {/* Page content */}
                <div 
                  className="flex-1 overflow-hidden relative"
                  onDoubleClick={e => {
                    // Double tap to go to next page (simplified)
                    if (e.clientX > window.innerWidth / 2) {
                      goToNextPage();
                    } else {
                      goToPreviousPage();
                    }
                  }}
                >
                  <div 
                    className="p-8 flex items-center justify-center"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    <div className="text-center max-w-xl">
                      {pages[currentPage]}
                    </div>
                  </div>
                </div>

                {/* Next page button */}
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={goToNextPage}
                  aria-label="Next page"
                  className="flex-shrink-0 p-2"
                  disabled={currentPage === totalPages - 1}
                >
                  <BookOpen className="h-4 w-4" rotate="180" />
                </Button>
              </div>
            )}
          </div>

          {/* Bottom toolbar */}
          <div className="flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-sm border-t">
            {/* Progress */}
            <div className="flex items-center space-x-2">
              <span className="text-sm">{currentPage + 1} / {totalPages}</span>
              <div className="flex-1">
                <Slider 
                  value={((currentPage + 1) / totalPages) * 100} 
                  onValueChange={value => {
                    const pageIndex = Math.floor((value / 100) * totalPages);
                    setCurrentPage(pageIndex);
                  }} 
                  className="h-1.5"
                />
              </div>
              <span className="text-sm">{Math.floor(((currentPage + 1) / totalPages) * 100)}%</span>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-4">
              {/* Font size */}
              <div className="relative">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => {
                    // Open font size dropdown
                  }}
                >
                  <Palette className="h-4 w-4" />
                </Button>
                <DropdownMenu 
                  align="end" 
                  className="w-48"
                >
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="p-0">
                      <Palette className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="p-2">
                    <Slider 
                      defaultValue={fontSize} 
                      onValueChange={handleFontSizeChange}
                      min={14}
                      max={24}
                      step={2}
                      className="w-full"
                    />
                    <div className="mt-2 text-xs text-center">
                      {fontSize}px
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Background color */}
              <div className="relative">
                <DropdownMenu 
                  align="end" 
                  className="w-48"
                >
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="p-0">
                      <Sun className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="p-2">
                    <DropdownMenuCheckboxItem 
                      checked={bgColor === 'white'} 
                      onCheckedChange={() => handleBgColorChange('white')}
                    >
                      White
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem 
                      checked={bgColor === 'sepia'} 
                      onCheckedChange={() => handleBgColorChange('sepia')}
                    >
                      Sepia
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem 
                      checked={bgColor === 'black'} 
                      onCheckedChange={() => handleBgColorChange('black')}
                    >
                      Black
                    </DropdownMenuCheckboxItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Scroll/Page-turn toggle */}
              <Button 
                variant="outline" 
                size="icon" 
                onClick={handleScrollModeToggle}
                aria-label={isScrollMode ? 'Page-turn mode' : 'Scroll mode'}
              >
                {isScrollMode ? <BookOpen className="h-4 w-4" /> : <Spinner className="h-4 w-4 animate-spin" />}
              </Button>

              {/* Bookmark */}
              <Button 
                variant="outline" 
                size="icon" 
                onClick={handleBookmark}
                aria-label="Bookmark"
              >
                {bookmark === currentPage ? 
                  <Bookmark className="h-4 w-4 text-primary" /> 
                  : <Bookmark className="h-4 w-4" />
                }
              </Button>

              {/* Jump to bookmark */}
              {bookmark !== null && bookmark !== undefined && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={handleJumpToBookmark}
                  aria-label="Jump to bookmark"
                  disabled={bookmark === currentPage}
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

// Simple spinner component
const Spinner = () => (
  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
);

// ArrowRight icon (simplified)
const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);