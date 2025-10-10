import { useState, useEffect } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { LoginScreen } from "./components/LoginScreen";
import { HomeTab } from "./components/HomeTab";
import { SubmitTab } from "./components/SubmitTab";
import { LoanHistoryTab } from "./components/LoanHistoryTab";
import { ProfileTab } from "./components/ProfileTab";
import { BottomNavigation } from "./components/BottomNavigation";
import { OfflineBanner } from "./components/OfflineBanner";
import { LoanDetailModal } from "./components/LoanDetailModal";
import { LanguageProvider } from "./components/LanguageContext";
import { ThemeProvider } from "./components/ThemeContext";
import { OnlineStatusToggle } from "./components/OnlineStatusToggle";
import { SimpleToast, useToast } from "./components/SimpleToast";
import { SubmissionSuccessPopup } from "./components/SubmissionSuccessPopup";

// YEH LINE UPDATE HUI HAI
const API_URL = import.meta.env.MODE === 'production'
  ? 'https://mudra-rakshak-backend.onrender.com'
  : 'http://127.0.0.1:5000';

interface Loan {
  id: string;
  amount: string;
  disbursalDate: string;
  purpose: string;
  status: "pending" | "approved" | "rejected";
  bankName: string;
  scheme: string;
  location?: string;
  timestamp?: string;
  uploadedProofs?: string[];
  officerRemarks?: string;
  verificationStep?: "uploaded" | "ai-validation" | "officer-review" | "approved" | "rejected";
  uploadedAt?: string;
  aiValidatedAt?: string;
  officerReviewedAt?: string;
  finalizedAt?: string;
  requiresVerification?: boolean;
}

interface UserProfile {
  name: string;
  phone: string;
  email: string;
  gender: string;
  age: number;
  profession: string;
  aadhaarId: string;
  digiLockerLinked: boolean;
}

function AppContent() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [activeTab, setActiveTab] = useState<"home" | "submit" | "history" | "profile">("home");
  const [isOffline, setIsOffline] = useState(false);
  const [showLoanDetail, setShowLoanDetail] = useState(false);
  const [selectedLoanForDetail, setSelectedLoanForDetail] = useState<Loan | null>(null);
  const [selectedLoanForSubmit, setSelectedLoanForSubmit] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { toasts, removeToast, success, error } = useToast();
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [lastSubmittedLoanId, setLastSubmittedLoanId] = useState<string>("");
  const [allLoans, setAllLoans] = useState<Loan[]>([]);

  const fetchLoans = () => {
    fetch(`${API_URL}/api/loans`)
      .then(response => response.json())
      .then(data => setAllLoans(data))
      .catch(err => {
        console.error("Loan data fetch karne me error:", err);
        error("Fetch Error", "Could not fetch loan data from the server.");
      });
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchLoans();
    }
  }, [isLoggedIn]);

  const userProfile: UserProfile = {
    name: "Samir Shaw",
    phone: "+91 98765 43210",
    email: "samir.shaw@example.com",
    gender: "Male",
    age: 20,
    profession: "Student",
    aadhaarId: "XXXX-XXXX-1234",
    digiLockerLinked: true,
  };

  const pendingLoans = allLoans.filter(loan => loan.requiresVerification);
  const loanHistory = allLoans.filter(loan => !loan.requiresVerification);
  const currentLoan = pendingLoans[0];

  const handleLogin = (name: string) => {
    setShowSplash(false);
    setUsername(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      setIsLoggedIn(false);
      setUsername("");
      setActiveTab("home");
      setShowLoanDetail(false);
      setIsLoggingOut(false);
      setAllLoans([]);
    }, 400);
  };

const handleSubmitProof = async (data: {
    loanId: string;
    photos: File[];
    videos: File[];
    location: string;
  }) => {
    const allFiles = [...data.photos, ...data.videos];
    const uploadedFileUrls: string[] = []; // Change variable name to urls

    for (const file of allFiles) {
      const formData = new FormData();
      formData.append('file', file);
      try {
        const uploadResponse = await fetch(`${API_URL}/api/upload`, {
          method: 'POST',
          body: formData,
        });
        const uploadResult = await uploadResponse.json();
        if (uploadResult.success) {
          // Backend ab 'filename' mein URL bhej raha hai
          uploadedFileUrls.push(uploadResult.filename); 
        } else {
          error("Upload Failed", `Could not upload ${file.name}.`);
          return;
        }
      } catch (err) {
        error("Network Error", "File upload failed.");
        return;
      }
    }

    const now = new Date().toLocaleString("en-IN");
    try {
        const response = await fetch(`${API_URL}/api/submit_proof`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                loanId: data.loanId,
                location: data.location,
                timestamp: now,
                uploadedProofs: uploadedFileUrls, // Send URLs instead of names
            }),
        });
        const result = await response.json();
        if (result.success) {
            fetchLoans(); 
            setLastSubmittedLoanId(data.loanId);
            setShowSuccessPopup(true);
        } else {
            error("Submission Failed", result.message);
        }
    } catch (err) {
        error("Network Error", "Could not connect to the server.");
    }
  };

  const openSubmitForLoan = (loanId: string) => {
    setSelectedLoanForSubmit(loanId);
    setActiveTab('submit');
  };

  const handleTabChange = (tab: "home" | "submit" | "history" | "profile") => {
    setActiveTab(tab);
  };

  const toggleOffline = () => setIsOffline(!isOffline);

  const handleSuccessPopupClose = () => {
    setShowSuccessPopup(false);
    setActiveTab("history");
  };

  if (showSplash) return <SplashScreen onComplete={() => setShowSplash(false)} />;
  if (!isLoggedIn) return <LoginScreen onLogin={handleLogin} />;

  return (
    <div className={`min-h-screen bg-background flex flex-col max-w-lg mx-auto relative shadow-premium-lg transition-smooth ${isLoggingOut ? 'animate-fade-out-scale' : ''}`}>
      <SimpleToast toasts={toasts} onRemove={removeToast} />
      <OfflineBanner isOffline={isOffline} />
      <div className="absolute top-4 right-4 z-50">
        <OnlineStatusToggle 
          isOffline={isOffline} 
          onToggle={toggleOffline}
          onShowToast={(type, title, description) => {
            if (type === 'success') success(title, description);
            else error(title, description);
          }}
        />
      </div>
      <div className="flex-1 flex flex-col animate-fade-in">
        {activeTab === "home" && (
          <HomeTab
            username={username}
            currentLoan={currentLoan}
            onViewDetails={() => { setSelectedLoanForDetail(currentLoan); setShowLoanDetail(true); }}
            onUploadProof={(loanId) => openSubmitForLoan(loanId)}
            totalLoans={allLoans.length}
            pendingCount={pendingLoans.length}
          />
        )}
        {activeTab === "submit" && (
          <SubmitTab
            userPhone={userProfile.phone}
            onSubmitProof={handleSubmitProof}
            pendingLoans={pendingLoans}
            initialLoan={selectedLoanForSubmit}
            onShowToast={(type, title, description) => {
              if (type === 'success') success(title, description);
              else error(title, description);
            }}
          />
        )}
        {activeTab === "history" && <LoanHistoryTab loans={loanHistory} />}
        {activeTab === "profile" && <ProfileTab profile={userProfile} onLogout={handleLogout} />}
      </div>
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      {selectedLoanForDetail && (
        <LoanDetailModal
          loan={selectedLoanForDetail}
          isOpen={showLoanDetail}
          onClose={() => {
            setShowLoanDetail(false);
            setSelectedLoanForDetail(null);
          }}
        />
      )}
      <SubmissionSuccessPopup
        isOpen={showSuccessPopup}
        onClose={handleSuccessPopupClose}
        loanId={lastSubmittedLoanId}
        hasMorePendingLoans={pendingLoans.length > 1}
        onSubmitAnother={() => {
          setShowSuccessPopup(false);
          setActiveTab("submit");
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}