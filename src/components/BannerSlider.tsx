import { useState, useEffect } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import slide1 from "figma:asset/ed973f691ad59bdce75c990ae6ac7ce850dc0adf.png";
import slide2 from "figma:asset/feef6a507a5fe80d8f6ebf0ad559f835673da0e7.png";
import slide3 from "figma:asset/f709c59f2bc18cdcfb2aa984787ae49b441eacde.png";
import slide4 from "figma:asset/8c345a5c5e5f1ddb9114e5680de4a4ec8212eeef.png";
import slide5 from "figma:asset/e2b587a58d4bbbdddac5cb5d47e0440293abda2c.png";
import slide6 from "figma:asset/5997fdf684f7ecd796012977c88e54f247dddb97.png";
import slide7 from "figma:asset/2007e5aa9b947d807ca1409f88b2d49c59b3a8b5.png";
import slide8 from "figma:asset/60acc97cade2c20a187a5223c514625242c987a2.png";
import slide9 from "figma:asset/bf7a31b4edcf0949e45345fa05ac79c9a122bed1.png";
import slide10 from "figma:asset/6d6dd8388311d6a856786cf65c1723b055c8147c.png";

interface Slide {
  image: string;
  url: string;
  title: string;
}

const slides: Slide[] = [
  {
    image: slide1,
    url: "https://socialjustice.gov.in",
    title: "Senior Citizen Welfare Portal"
  },
  {
    image: slide2,
    url: "https://socialjustice.gov.in",
    title: "National Toll-Free Helpline"
  },
  {
    image: slide3,
    url: "https://socialjustice.gov.in",
    title: "Swachhata Hi Seva 2025"
  },
  {
    image: slide4,
    url: "https://socialjustice.gov.in/nasha-mukt-bharat",
    title: "Nasha Mukt Bharat Abhiyaan"
  },
  {
    image: slide5,
    url: "https://socialjustice.gov.in/ageing-india",
    title: "National Conference on Ageing in India"
  },
  {
    image: slide6,
    url: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx",
    title: "RBI Home Loan Guidelines"
  },
  {
    image: slide7,
    url: "https://www.niti.gov.in",
    title: "NITI Aayog & G20 India Initiative"
  },
  {
    image: slide8,
    url: "https://www.rbi.org.in",
    title: "Reserve Bank of India - Financial Services"
  },
  {
    image: slide9,
    url: "https://www.worldbank.org/en/country/india",
    title: "World Bank India - Development Finance"
  },
  {
    image: slide10,
    url: "https://www.rbi.org.in/financialeducation",
    title: "Understanding CRR & SLR - Banking Regulations"
  }
];

export function BannerSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showPermission, setShowPermission] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [selectedTitle, setSelectedTitle] = useState("");
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  // Auto-slide effect with progress
  useEffect(() => {
    if (isPaused) {
      setProgress(0);
      return;
    }
    
    // Reset progress when slide changes
    setProgress(0);
    
    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + (100 / 50); // 5000ms / 100ms intervals
      });
    }, 100);
    
    // Slide change
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(progressInterval);
    };
  }, [isPaused, currentSlide]);

  // Handle swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    } else if (isRightSwipe) {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }

    // Reset
    setTouchStart(0);
    setTouchEnd(0);
  };

  const handleSlideClick = (slide: Slide) => {
    setSelectedUrl(slide.url);
    setSelectedTitle(slide.title);
    setShowPermission(true);
  };

  const handleAllow = () => {
    window.open(selectedUrl, "_blank", "noopener,noreferrer");
    setShowPermission(false);
  };

  const handleCancel = () => {
    setShowPermission(false);
  };

  return (
    <>
      <div className="relative w-full mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        {/* Slides Container */}
        <div 
          className="relative w-full h-36 xs:h-40 sm:h-44 md:h-48 rounded-3xl overflow-hidden shadow-premium-lg bg-white dark:bg-gray-800"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              onClick={() => handleSlideClick(slide)}
              className={`absolute inset-0 transition-all duration-700 ease-in-out cursor-pointer group ${
                index === currentSlide
                  ? "opacity-100 translate-x-0"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
              }`}
            >
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
            </div>
          ))}
          
          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 dark:bg-black/20">
            <div 
              className="h-full bg-[#1E88E5] transition-all duration-100 ease-linear shadow-sm"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-4 px-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 touch-manipulation ${
                index === currentSlide
                  ? "w-8 bg-[#1E88E5] shadow-sm"
                  : "w-2.5 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Permission Dialog */}
      <AlertDialog open={showPermission} onOpenChange={setShowPermission}>
        <AlertDialogContent className="max-w-[90%] w-full sm:max-w-md rounded-3xl glass-card border-2 border-white/30 dark:border-white/10 shadow-premium-lg">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl text-center text-gray-800 dark:text-gray-200">
              Open External Website
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-gray-600 dark:text-gray-400 pt-2">
              Allow <span className="font-semibold text-[#1E88E5]">Mudra Rakshak</span> to open the official website in your browser?
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="py-4">
            <div className="bg-blue-50 dark:bg-blue-900/30 rounded-2xl p-4 border border-blue-100 dark:border-blue-800">
              <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
                <span className="font-semibold">{selectedTitle}</span>
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center break-all">
                {selectedUrl}
              </p>
            </div>
          </div>

          <AlertDialogFooter className="flex-row gap-3 sm:gap-3">
            <AlertDialogCancel
              onClick={handleCancel}
              className="flex-1 h-12 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-sm transition-smooth active:scale-95"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleAllow}
              className="flex-1 h-12 rounded-xl bg-gradient-to-r from-[#1E88E5] to-[#2E7D32] hover:from-[#1976D2] hover:to-[#1B5E20] text-white shadow-lg transition-smooth active:scale-95"
            >
              Allow
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
