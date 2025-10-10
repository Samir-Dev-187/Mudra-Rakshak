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
  Loader2, // <-- Import the loader icon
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

  // --- LOCATION STATE CHANGES ---
  const [currentLocation, setCurrentLocation] = useState<string | null>(null);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  // ------------------------------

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

  // --- UPDATED LOCATION FUNCTION ---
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
  // ---------------------------------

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
    // Reset all states when a new loan is selected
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
  
  // The loan list part remains unchanged, so I've omitted it for brevity.
  // Just replace the whole file.
  if (!selectedLoan) {
    return (
        <div className="flex-1 overflow-y-auto pb-24">
         <div className="sticky top-0 z-10 glass-card px-5 pt-8 pb-4 shadow-sm border-b border-border">
           <div className="flex items-center gap-2">
             <FileText className="w-6 h-6 text-primary dark:text-primary" />
             <h2 className="text-foreground dark:text-foreground">{t("submit")}</h2>
           </div>
           {pendingLoans.length > 0 && (
             <p className="text-sm text-muted-foreground dark:text-muted-foreground mt-1">
               {pendingLoans.length} {t("pendingLoansRequireVerification")}
             </p>
           )}
         </div>
         
         <div className="px-5 pb-8 pt-4">
           {pendingLoans.length === 0 ? (
             <div className="glass-card rounded-2xl shadow-premium p-8 text-center animate-slide-up">
               <div className="w-20 h-20 bg-success/10 dark:bg-success/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                 <CheckCircle2 className="w-10 h-10 text-success dark:text-success" />
               </div>
               <h3 className="text-foreground dark:text-foreground mb-2">{t("noLoansRequireVerification")}</h3>
               <p className="text-muted-foreground dark:text-muted-foreground">
                 {t("allLoansVerified")}
               </p>
             </div>
           ) : (
             <>
               <div className="glass-card rounded-2xl p-6 mb-5 shadow-premium animate-slide-up border border-border">
                 <h4 className="text-foreground dark:text-foreground mb-3 flex items-center gap-2">
                   <span className="w-6 h-6 bg-primary dark:bg-primary text-white rounded-full flex items-center justify-center text-sm">ℹ</span>
                   How to Submit
                 </h4>
                 <ul className="space-y-2 text-sm text-muted-foreground dark:text-muted-foreground">
                   <li className="flex items-start gap-2"><span className="text-primary dark:text-primary mt-0.5">1.</span><span>Select a loan from the list below</span></li>
                   <li className="flex items-start gap-2"><span className="text-primary dark:text-primary mt-0.5">2.</span><span>Enable location (geo-tag auto-detected)</span></li>
                   <li className="flex items-start gap-2"><span className="text-primary dark:text-primary mt-0.5">3.</span><span>Upload clear photos/videos of purchased assets</span></li>
                   <li className="flex items-start gap-2"><span className="text-primary dark:text-primary mt-0.5">4.</span><span>Submit for AI validation and officer review</span></li>
                 </ul>
               </div>

               <Alert className="mb-5 bg-destructive/10 dark:bg-destructive/20 border-destructive dark:border-destructive rounded-2xl shadow-premium animate-slide-up">
                 <AlertTriangle className="h-5 w-5 text-destructive dark:text-destructive" />
                 <AlertDescription className="text-sm text-foreground dark:text-foreground ml-2">
                   <span className="block mb-1"><strong>⚠️ WARNING - Legal Consequences</strong></span>
                   Do NOT upload fake, copied, AI-generated, or internet images/videos. Fraudulent submissions will lead to strict legal action.
                 </AlertDescription>
               </Alert>

               <div className="space-y-3">
                 <h4 className="text-foreground dark:text-foreground mb-3">{t("selectLoanToVerify")}</h4>
                 {pendingLoans.map((loan, index) => (
                   <button
                     key={loan.id}
                     onClick={() => handleSelectLoan(loan)}
                     className="w-full glass-card rounded-2xl p-5 shadow-premium hover:shadow-premium-lg transition-smooth active:scale-98 text-left animate-slide-up border border-border"
                     style={{ animationDelay: `${index * 0.1}s` }}
                   >
                     <div className="flex items-center justify-between mb-3">
                       <div className="flex-1">
                         <p className="text-sm text-muted-foreground dark:text-muted-foreground mb-1">{t("loanId")}: {loan.id}</p>
                         <p className="text-primary dark:text-primary mb-1">₹{loan.amount}</p>
                         <p className="text-sm text-foreground dark:text-foreground">{loan.purpose}</p>
                       </div>
                       <ChevronRight className="w-5 h-5 text-primary dark:text-primary flex-shrink-0" />
                     </div>
                     <div className="flex items-center gap-2 text-xs text-muted-foreground dark:text-muted-foreground"><Clock className="w-3 h-3" /><span>Disbursed: {loan.disbursalDate}</span></div>
                     <div className="mt-3 p-2 rounded-lg bg-warning/10 dark:bg-warning/20 border border-warning/20"><p className="text-xs text-warning dark:text-warning">{t("pending")} - {t("uploadProof")}</p></div>
                   </button>
                 ))}
               </div>
             </>
           )}
         </div>
       </div>
    );
   }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <div className="sticky top-0 z-10 glass-card px-5 pt-8 pb-4 shadow-sm border-b border-border">
        <button onClick={handleBackToList} className="flex items-center gap-2 text-primary dark:text-primary mb-3 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Loans</span>
        </button>
        <h2 className="text-foreground dark:text-foreground">{t("uploadProof")}</h2>
        <p className="text-sm text-muted-foreground dark:text-muted-foreground mt-1">{t("loanId")}: {selectedLoan.id}</p>
      </div>

      <div className="px-5 pb-8 pt-4 animate-slide-up">
        {/* Loan Details Card */}
        <div className="glass-card rounded-2xl p-5 mb-5 shadow-premium border border-border">
            <h4 className="text-foreground dark:text-foreground mb-3">{t("loanAmount")}</h4>
            <p className="text-primary dark:text-primary mb-2">₹{selectedLoan.amount}</p>
            <p className="text-sm text-foreground dark:text-foreground mb-3">{selectedLoan.purpose}</p>
            <div className="pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground dark:text-muted-foreground mb-1">{t("bankName")}</p>
                <p className="text-sm text-foreground dark:text-foreground">{selectedLoan.bankName}</p>
            </div>
        </div>

        <div className="space-y-5">
          {/* Phone Number Input */}
          <div>
            <Label htmlFor="phone" className="text-foreground dark:text-foreground">Phone Number</Label>
            <Input id="phone" type="tel" value={userPhone} disabled className="mt-2 h-12 rounded-xl bg-input-background dark:bg-input-background border-border dark:border-border text-foreground dark:text-foreground"/>
          </div>

          {/* --- UPDATED LOCATION SECTION --- */}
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
          {/* --------------------------------- */}

          {/* Upload Buttons */}
          <div>
            <input type="file" ref={photoInputRef} onChange={handlePhotoSelect} accept="image/*" multiple className="hidden"/>
            <input type="file" ref={videoInputRef} onChange={handleVideoSelect} accept="video/*" multiple className="hidden"/>
            <Label className="text-foreground dark:text-foreground mb-3 block">Upload Proof</Label>
            <div className="grid grid-cols-2 gap-4">
              <Button onClick={handleTakePhotoClick} disabled={!locationEnabled} className="h-32 rounded-xl bg-primary dark:bg-primary hover:bg-primary/90 text-white flex flex-col items-center justify-center gap-2 shadow-premium hover:shadow-lg transition-smooth active:scale-95 disabled:opacity-50">
                <Camera className="w-8 h-8" />
                <span>Take/Upload Photo</span>
                {photos.length > 0 && <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{photos.length} added</span>}
              </Button>
              <Button onClick={handleRecordVideoClick} disabled={!locationEnabled} className="h-32 rounded-xl bg-destructive dark:bg-destructive hover:bg-destructive/90 text-white flex flex-col items-center justify-center gap-2 shadow-premium hover:shadow-lg transition-smooth active:scale-95 disabled:opacity-50">
                <Video className="w-8 h-8" />
                <span>Record/Upload Video</span>
                {videos.length > 0 && <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{videos.length} added</span>}
              </Button>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={!locationEnabled || (photos.length === 0 && videos.length === 0) || isSubmitting}
            className="w-full h-14 rounded-xl bg-success dark:bg-success hover:bg-success/90 text-white shadow-premium hover:shadow-premium-lg mt-6 transition-smooth active:scale-95 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting...</span>
              </div>
            ) : (
              "Submit Proof"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}