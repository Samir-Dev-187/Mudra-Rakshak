import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Camera,
  Video,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  ChevronRight,
  ArrowLeft,
  Loader2, // Loader icon import kiya hua hai
} from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";
import { useLanguage } from "./LanguageContext";

interface Loan {
  id: string;
  amount: string;
  disbursalDate: string;
  purpose: string;
  status: "pending" | "approved" | "rejected";
  bankName: string;
  scheme: string;
  requiresVerification?: boolean;
}

interface SubmitTabProps {
  userPhone: string;
  pendingLoans: Loan[];
  onSubmitProof: (data: {
    loanId: string;
    photos: File[];
    videos: File[];
    location: string;
  }) => Promise<void>;
  onShowToast?: (type: 'success' | 'error', title: string, description?: string) => void;
  initialLoan?: string | null;
}

export function SubmitTab({
  userPhone,
  pendingLoans,
  onSubmitProof,
  onShowToast,
  initialLoan = null,
}: SubmitTabProps) {
  const { t } = useLanguage();
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);

  // States
  const [currentLocation, setCurrentLocation] = useState<string | null>(null);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString("en-IN"));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleTakePhotoClick = () => photoInputRef.current?.click();
  const handleRecordVideoClick = () => videoInputRef.current?.click();

  const handlePhotoSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setPhotos(prevPhotos => [...prevPhotos, ...Array.from(event.target.files!)]);
    }
  };

  const handleVideoSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setVideos(prevVideos => [...prevVideos, ...Array.from(event.target.files!)]);
    }
  };

  // *** REVERSE GEOCODING LOGIC ADD KIYA GAYA HAI ***
  const handleEnableLocation = () => {
    setIsFetchingLocation(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser.");
      setIsFetchingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // OpenStreetMap API ko call karke address fetch karein
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await response.json();

          if (data && data.address) {
            const address = data.address;
            // Address ko format karein: village/town, district, state
            const formattedAddress = [
              address.village || address.town || address.city,
              address.county || address.state_district,
              address.state
            ].filter(Boolean).join(', ');
            
            setCurrentLocation(formattedAddress);
          } else {
            // Agar address nahi mila to coordinates dikhayein
            setCurrentLocation(`Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
          }

          setCurrentTime(new Date().toLocaleString("en-IN"));
          setLocationEnabled(true);
          onShowToast?.('success', 'Location Enabled', 'Your location has been captured.');

        } catch (apiError) {
          setLocationError("Could not fetch address. Please check your internet connection.");
          setCurrentLocation(`Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`); // Fallback to coordinates
          setLocationEnabled(true); // Allow proceeding with coordinates
        } finally {
          setIsFetchingLocation(false);
        }
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setLocationError("Location access denied. Please allow location in your browser settings.");
        } else {
          setLocationError("Could not get your location. Please try again.");
        }
        setIsFetchingLocation(false);
      }
    );
  };
  
  // Baaki functions same rahenge
  const handleSubmit = async () => {
    if (selectedLoan && locationEnabled && currentLocation && (photos.length > 0 || videos.length > 0)) {
      setIsSubmitting(true);
      try {
        await onSubmitProof({
          loanId: selectedLoan.id,
          photos,
          videos,
          location: currentLocation,
        });
      } catch (error) {
        onShowToast?.('error', 'Submission Failed', 'Something went wrong while submitting.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleSelectLoan = (loan: Loan) => {
    setSelectedLoan(loan);
    setLocationEnabled(false);
    setCurrentLocation(null);
    setLocationError(null);
    setPhotos([]);
    setVideos([]);
  };

  useEffect(() => {
    if (initialLoan) {
      const loan = pendingLoans.find(l => l.id === initialLoan) || null;
      if (loan) setSelectedLoan(loan);
    }
  }, [initialLoan, pendingLoans]);

  const handleBackToList = () => {
    setSelectedLoan(null);
  };
  
  // Loan list JSX (no changes here)
  if (!selectedLoan) {
    return (
      // ... same code as before ...
      <div/>
    );
  }

  // Submit form JSX (updated location section)
  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* ... (Header and other sections are same) ... */}
      <div className="px-5 pb-8 pt-4 animate-slide-up">
        {/* ... */}
        <div className="space-y-5">
          {/* ... */}
          {/* --- UPDATED LOCATION UI --- */}
          <div>
            <Label className="text-foreground dark:text-foreground mb-2 block">Location Access</Label>
            {!locationEnabled ? (
              <Button onClick={handleEnableLocation} disabled={isFetchingLocation} variant="outline" className="w-full h-12 rounded-xl border-primary dark:border-primary text-primary dark:text-primary hover:bg-primary/10 dark:hover:bg-primary/10 transition-smooth active:scale-95">
                {isFetchingLocation ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Fetching Location...
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4 mr-2" />
                    Allow Location Access
                  </>
                )}
              </Button>
            ) : (
              <div className="bg-success/10 dark:bg-success/20 rounded-xl p-4 border border-success/20 shadow-sm animate-slide-up">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-success dark:text-success mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground mb-1">Location Detected</p>
                    <p className="text-foreground dark:text-foreground">{currentLocation}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground dark:text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{currentTime}</span>
                    </div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-success dark:text-success" />
                </div>
              </div>
            )}
            {locationError && (
              <p className="text-xs text-destructive mt-2">{locationError}</p>
            )}
          </div>
          {/* ... (upload and submit buttons are same) ... */}
        </div>
      </div>
    </div>
  );
}