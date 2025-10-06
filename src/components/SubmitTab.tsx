import { useState } from "react";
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
    photos: string[];
    videos: string[];
    location: string;
  }) => void;
  onNavigateToDashboard?: () => void;
  onShowToast?: (type: 'success' | 'error', title: string, description?: string) => void;
}

export function SubmitTab({ 
  userPhone, 
  pendingLoans,
  onSubmitProof, 
  onNavigateToDashboard, 
  onShowToast 
}: SubmitTabProps) {
  const { t } = useLanguage();
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [currentLocation] = useState("Mumbai, Maharashtra");
  const [currentTime] = useState(new Date().toLocaleString("en-IN"));

  const handleEnableLocation = () => {
    setLocationEnabled(true);
  };

  const handleTakePhoto = () => {
    setPhotos([...photos, `photo_${Date.now()}.jpg`]);
  };

  const handleRecordVideo = () => {
    setVideos([...videos, `video_${Date.now()}.mp4`]);
  };

  const handleSubmit = () => {
    if (selectedLoan && locationEnabled && (photos.length > 0 || videos.length > 0)) {
      onSubmitProof({
        loanId: selectedLoan.id,
        photos,
        videos,
        location: currentLocation,
      });

      // Reset form
      setSelectedLoan(null);
      setLocationEnabled(false);
      setPhotos([]);
      setVideos([]);

      if (onShowToast) {
        onShowToast('success', t("submissionSuccessful"), "");
      }
    }
  };

  const handleSelectLoan = (loan: Loan) => {
    setSelectedLoan(loan);
    setLocationEnabled(false);
    setPhotos([]);
    setVideos([]);
  };

  const handleBackToList = () => {
    setSelectedLoan(null);
    setLocationEnabled(false);
    setPhotos([]);
    setVideos([]);
  };

  // Show pending loans list
  if (!selectedLoan) {
    return (
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Sticky Header with Dark Mode Support */}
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
              {/* Instructions Card */}
              <div className="glass-card rounded-2xl p-6 mb-5 shadow-premium animate-slide-up border border-border">
                <h4 className="text-foreground dark:text-foreground mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 bg-primary dark:bg-primary text-white rounded-full flex items-center justify-center text-sm">
                    ℹ
                  </span>
                  How to Submit
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground dark:text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary dark:text-primary mt-0.5">1.</span>
                    <span>Select a loan from the list below</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary dark:text-primary mt-0.5">2.</span>
                    <span>Enable location (geo-tag auto-detected)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary dark:text-primary mt-0.5">3.</span>
                    <span>Upload clear photos/videos of purchased assets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary dark:text-primary mt-0.5">4.</span>
                    <span>Submit for AI validation and officer review</span>
                  </li>
                </ul>
              </div>

              {/* Fraud Warning with Dark Mode Support */}
              <Alert className="mb-5 bg-destructive/10 dark:bg-destructive/20 border-destructive dark:border-destructive rounded-2xl shadow-premium animate-slide-up">
                <AlertTriangle className="h-5 w-5 text-destructive dark:text-destructive" />
                <AlertDescription className="text-sm text-foreground dark:text-foreground ml-2">
                  <span className="block mb-1">
                    <strong>⚠️ WARNING - Legal Consequences</strong>
                  </span>
                  Do NOT upload fake, copied, AI-generated, or internet images/videos.
                  Fraudulent submissions will lead to strict legal action.
                </AlertDescription>
              </Alert>

              {/* Pending Loans List */}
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
                        <p className="text-sm text-muted-foreground dark:text-muted-foreground mb-1">
                          {t("loanId")}: {loan.id}
                        </p>
                        <p className="text-primary dark:text-primary mb-1">₹{loan.amount}</p>
                        <p className="text-sm text-foreground dark:text-foreground">{loan.purpose}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-primary dark:text-primary flex-shrink-0" />
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground dark:text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>Disbursed: {loan.disbursalDate}</span>
                    </div>

                    <div className="mt-3 p-2 rounded-lg bg-warning/10 dark:bg-warning/20 border border-warning/20">
                      <p className="text-xs text-warning dark:text-warning">
                        {t("pending")} - {t("uploadProof")}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // Show submission form for selected loan
  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Sticky Header with Back Button */}
      <div className="sticky top-0 z-10 glass-card px-5 pt-8 pb-4 shadow-sm border-b border-border">
        <button
          onClick={handleBackToList}
          className="flex items-center gap-2 text-primary dark:text-primary mb-3 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Loans</span>
        </button>
        <h2 className="text-foreground dark:text-foreground">{t("uploadProof")}</h2>
        <p className="text-sm text-muted-foreground dark:text-muted-foreground mt-1">
          {t("loanId")}: {selectedLoan.id}
        </p>
      </div>
      
      <div className="px-5 pb-8 pt-4 animate-slide-up">
        {/* Selected Loan Summary */}
        <div className="glass-card rounded-2xl p-5 mb-5 shadow-premium border border-border">
          <h4 className="text-foreground dark:text-foreground mb-3">{t("loanAmount")}</h4>
          <p className="text-primary dark:text-primary mb-2">₹{selectedLoan.amount}</p>
          <p className="text-sm text-foreground dark:text-foreground mb-3">{selectedLoan.purpose}</p>
          <div className="pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground dark:text-muted-foreground mb-1">{t("bankName")}</p>
            <p className="text-sm text-foreground dark:text-foreground">{selectedLoan.bankName}</p>
          </div>
        </div>

        {/* Upload Guidelines with Dark Mode Support */}
        <div className="bg-warning/10 dark:bg-warning/20 rounded-2xl p-4 border border-warning/20 mb-5">
          <h5 className="text-sm text-foreground dark:text-foreground mb-2">Upload Guidelines</h5>
          <ul className="space-y-1 text-xs text-muted-foreground dark:text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-warning dark:text-warning">•</span>
              <span>Photos must be original and clear</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-warning dark:text-warning">•</span>
              <span>Include receipts and bills in photos</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-warning dark:text-warning">•</span>
              <span>Videos maximum 2 minutes duration</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-warning dark:text-warning">•</span>
              <span>Location & timestamp will be auto-attached</span>
            </li>
          </ul>
        </div>

        {/* Form */}
        <div className="space-y-5">
          {/* Phone Number */}
          <div>
            <Label htmlFor="phone" className="text-foreground dark:text-foreground">
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              value={userPhone}
              disabled
              className="mt-2 h-12 rounded-xl bg-input-background dark:bg-input-background border-border dark:border-border text-foreground dark:text-foreground"
            />
          </div>

          {/* Location Permission */}
          <div>
            <Label className="text-foreground dark:text-foreground mb-2 block">Location Access</Label>
            {!locationEnabled ? (
              <Button
                onClick={handleEnableLocation}
                variant="outline"
                className="w-full h-12 rounded-xl border-primary dark:border-primary text-primary dark:text-primary hover:bg-primary/10 dark:hover:bg-primary/10 transition-smooth active:scale-95"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Allow Location Access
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
          </div>

          {/* Upload Section */}
          <div>
            <Label className="text-foreground dark:text-foreground mb-3 block">Upload Proof</Label>
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={handleTakePhoto}
                disabled={!locationEnabled}
                className="h-32 rounded-xl bg-primary dark:bg-primary hover:bg-primary/90 dark:hover:bg-primary/90 text-white flex flex-col items-center justify-center gap-2 shadow-premium hover:shadow-lg transition-smooth active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Camera className="w-8 h-8" />
                <span>Take Photo</span>
                {photos.length > 0 && (
                  <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                    {photos.length} added
                  </span>
                )}
              </Button>
              <Button
                onClick={handleRecordVideo}
                disabled={!locationEnabled}
                className="h-32 rounded-xl bg-destructive dark:bg-destructive hover:bg-destructive/90 dark:hover:bg-destructive/90 text-white flex flex-col items-center justify-center gap-2 shadow-premium hover:shadow-lg transition-smooth active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Video className="w-8 h-8" />
                <span>Record Video</span>
                {videos.length > 0 && (
                  <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                    {videos.length} added
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={!locationEnabled || (photos.length === 0 && videos.length === 0)}
            className="w-full h-14 rounded-xl bg-success dark:bg-success hover:bg-success/90 dark:hover:bg-success/90 text-white shadow-premium hover:shadow-premium-lg mt-6 transition-smooth active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Proof
          </Button>
        </div>
      </div>
    </div>
  );
}
