import { useState } from "react";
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
  // Verification tracking
  verificationStep?: "uploaded" | "ai-validation" | "officer-review" | "approved" | "rejected";
  uploadedAt?: string;
  aiValidatedAt?: string;
  officerReviewedAt?: string;
  finalizedAt?: string;
  requiresVerification?: boolean; // New loans that need proof submission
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
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { toasts, removeToast, success, error } = useToast();
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [lastSubmittedLoanId, setLastSubmittedLoanId] = useState<string>("");
  const [allLoans, setAllLoans] = useState<Loan[]>([]);

  // Mock data - Initialize on first render
  const [initialized, setInitialized] = useState(false);
  
  if (!initialized) {
    const pendingLoans: Loan[] = [
      {
        id: "LN-240915-A1B2C3",
        amount: "2,50,000",
        disbursalDate: "15 Sep 2024",
        purpose: "Agricultural Equipment Purchase",
        status: "pending",
        bankName: "State Bank of India",
        scheme: "PM-KISAN Agriculture Equipment Scheme",
        requiresVerification: true,
      },
      {
        id: "LN-241001-D4E5F6",
        amount: "3,00,000",
        disbursalDate: "01 Oct 2024",
        purpose: "Dairy Farming Equipment",
        status: "pending",
        bankName: "Punjab National Bank",
        scheme: "National Livestock Mission",
        requiresVerification: true,
      },
    ];

    const completedLoans: Loan[] = [
      {
        id: "LN-230512-G7H8I9",
        amount: "1,50,000",
        disbursalDate: "12 May 2023",
        purpose: "Dairy Farming Equipment",
        status: "approved",
        bankName: "Punjab National Bank",
        scheme: "National Livestock Mission",
        location: "Pune, Maharashtra",
        timestamp: "15 Jun 2023, 2:30 PM",
        uploadedProofs: ["photo_1.jpg", "photo_2.jpg"],
        officerRemarks: "All documents verified successfully. Equipment purchase confirmed.",
        verificationStep: "approved",
        uploadedAt: "15 Jun 2023, 2:30 PM",
        aiValidatedAt: "15 Jun 2023, 3:45 PM",
        officerReviewedAt: "16 Jun 2023, 10:00 AM",
        finalizedAt: "16 Jun 2023, 4:30 PM",
        requiresVerification: false,
      },
      {
        id: "LN-221108-J1K2L3",
        amount: "75,000",
        disbursalDate: "08 Nov 2022",
        purpose: "Irrigation System Installation",
        status: "approved",
        bankName: "Bank of Baroda",
        scheme: "Pradhan Mantri Krishi Sinchayee Yojana",
        location: "Nashik, Maharashtra",
        timestamp: "20 Nov 2022, 11:15 AM",
        uploadedProofs: ["photo_1.jpg", "video_1.mp4"],
        officerRemarks: "Irrigation system installed and verified on-site.",
        verificationStep: "approved",
        uploadedAt: "20 Nov 2022, 11:15 AM",
        aiValidatedAt: "20 Nov 2022, 12:30 PM",
        officerReviewedAt: "21 Nov 2022, 9:00 AM",
        finalizedAt: "21 Nov 2022, 3:15 PM",
        requiresVerification: false,
      },
    ];

    setAllLoans([...pendingLoans, ...completedLoans]);
    setInitialized(true);
  }

  const userProfile: UserProfile = {
    name: "Rajesh Kumar Sharma",
    phone: "+91 98765 43210",
    email: "rajesh.sharma@example.com",
    gender: "Male",
    age: 42,
    profession: "Farmer",
    aadhaarId: "XXXX-XXXX-4567",
    digiLockerLinked: true,
  };

  const pendingLoans = allLoans.filter(loan => loan.requiresVerification);
  const loanHistory = allLoans.filter(loan => !loan.requiresVerification);
  const currentLoan = pendingLoans[0];

  const handleLogin = (name: string) => {
    setShowSplash(false); // Ensure splash is hidden
    setUsername(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    // Animate out, then reset state
    setTimeout(() => {
      setIsLoggedIn(false);
      setUsername("");
      setActiveTab("home");
      setShowLoanDetail(false);
      setIsLoggingOut(false);
      setInitialized(false);
      setAllLoans([]);
    }, 400);
  };

  const handleSubmitProof = (data: {
    loanId: string;
    photos: string[];
    videos: string[];
    location: string;
  }) => {
    console.log("Proof submitted:", data);
    
    const now = new Date().toLocaleString("en-IN");
    
    // Update the loan with submission data
    setAllLoans(prevLoans => prevLoans.map(loan => {
      if (loan.id === data.loanId) {
        return {
          ...loan,
          location: data.location,
          timestamp: now,
          uploadedProofs: [...data.photos, ...data.videos],
          verificationStep: "uploaded" as const,
          uploadedAt: now,
          requiresVerification: false, // Mark as no longer requiring verification
        };
      }
      return loan;
    }));

    // Show success popup
    setLastSubmittedLoanId(data.loanId);
    setShowSuccessPopup(true);
    
    // Simulate AI validation after 5 seconds
    setTimeout(() => {
      setAllLoans(prevLoans => prevLoans.map(loan => {
        if (loan.id === data.loanId) {
          const aiTime = new Date().toLocaleString("en-IN");
          return {
            ...loan,
            verificationStep: "ai-validation" as const,
            aiValidatedAt: aiTime,
          };
        }
        return loan;
      }));
    }, 5000);

    // Simulate officer review after 10 seconds
    setTimeout(() => {
      setAllLoans(prevLoans => prevLoans.map(loan => {
        if (loan.id === data.loanId) {
          const reviewTime = new Date().toLocaleString("en-IN");
          return {
            ...loan,
            verificationStep: "officer-review" as const,
            officerReviewedAt: reviewTime,
          };
        }
        return loan;
      }));
    }, 10000);
  };

  const handleTabChange = (tab: "home" | "submit" | "history" | "profile") => {
    setActiveTab(tab);
    
    // If navigating to home from submit success, update the active tab
    if (tab === "home") {
      // Home will show updated status
    }
  };

  // Toggle offline mode for demo
  const toggleOffline = () => {
    setIsOffline(!isOffline);
  };

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen bg-background flex flex-col max-w-lg mx-auto relative shadow-premium-lg transition-smooth ${isLoggingOut ? 'animate-fade-out-scale' : ''}`}>
      {/* Toast Notifications */}
      <SimpleToast toasts={toasts} onRemove={removeToast} />
      
      {/* Offline Banner */}
      <OfflineBanner isOffline={isOffline} />

      {/* Demo: Toggle offline mode button (hidden in production) */}
      <div className="absolute top-4 right-4 z-50">
        <OnlineStatusToggle 
          isOffline={isOffline} 
          onToggle={toggleOffline}
          onShowToast={(type, title, description) => {
            if (type === 'success') {
              success(title, description);
            } else {
              error(title, description);
            }
          }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col animate-fade-in">
        {activeTab === "home" && (
          <HomeTab
            username={username}
            currentLoan={currentLoan}
            onViewDetails={() => {
              setSelectedLoanForDetail(currentLoan);
              setShowLoanDetail(true);
            }}
            onUploadProof={() => setActiveTab("submit")}
          />
        )}
        {activeTab === "submit" && (
          <SubmitTab
            userPhone={userProfile.phone}
            onSubmitProof={handleSubmitProof}
            onNavigateToDashboard={() => setActiveTab("home")}
            pendingLoans={pendingLoans}
            onShowToast={(type, title, description) => {
              if (type === 'success') {
                success(title, description);
              } else {
                error(title, description);
              }
            }}
          />
        )}
        {activeTab === "history" && <LoanHistoryTab loans={loanHistory} />}
        {activeTab === "profile" && <ProfileTab profile={userProfile} onLogout={handleLogout} />}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Loan Detail Modal */}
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

      {/* Submission Success Popup */}
      <SubmissionSuccessPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        loanId={lastSubmittedLoanId}
        hasMorePendingLoans={pendingLoans.length > 0}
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
