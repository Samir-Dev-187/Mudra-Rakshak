import { useState } from "react";
import { Globe, Check } from "lucide-react";
import { Button } from "./ui/button";

export type Language = "en" | "hi";

interface LanguageSwitchProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  variant?: "toggle" | "dropdown";
}

export function LanguageSwitch({ 
  currentLanguage, 
  onLanguageChange,
  variant = "toggle"
}: LanguageSwitchProps) {
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "en" as Language, name: "English", nativeName: "English" },
    { code: "hi" as Language, name: "Hindi", nativeName: "हिंदी" }
  ];

  if (variant === "toggle") {
    return (
      <div className="inline-flex bg-white rounded-xl p-1 shadow-sm border border-gray-200">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onLanguageChange(lang.code)}
            className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
              currentLanguage === lang.code
                ? "bg-gradient-to-r from-[#1E88E5] to-[#2E7D32] text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {lang.code.toUpperCase()}
          </button>
        ))}
      </div>
    );
  }

  // Dropdown variant
  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        className="h-10 px-4 rounded-xl border-2 border-gray-200 bg-white hover:border-[#1E88E5] hover:bg-blue-50 transition-all duration-200"
      >
        <Globe className="w-4 h-4 mr-2 text-[#1E88E5]" />
        <span className="text-sm text-gray-700">
          {languages.find(l => l.code === currentLanguage)?.nativeName}
        </span>
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Menu */}
          <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-premium-lg border border-gray-100 overflow-hidden z-50 animate-slide-up">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  onLanguageChange(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 flex items-center justify-between transition-colors ${
                  currentLanguage === lang.code
                    ? "bg-blue-50 text-[#1E88E5]"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="text-left">
                  <div className="text-sm">{lang.nativeName}</div>
                  <div className="text-xs text-gray-500">{lang.name}</div>
                </div>
                {currentLanguage === lang.code && (
                  <Check className="w-5 h-5 text-[#2E7D32]" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Translation helper
export const translations = {
  en: {
    // Login
    login: "Login",
    phoneNumber: "Phone Number",
    password: "Password",
    enterOTP: "Enter OTP",
    loginWithOTP: "Login with OTP",
    
    // Dashboard
    welcomeBack: "Welcome",
    currentLoan: "Current Loan",
    viewDetails: "View Details",
    uploadProof: "Upload Proof",
    loanAmount: "Loan Amount",
    disbursalDate: "Disbursal Date",
    purpose: "Purpose",
    status: "Status",
    
    // Submit
    submitLoanProof: "Submit Loan Proof",
    loanId: "Loan ID",
    location: "Location",
    enableLocation: "Enable Location",
    capturePhoto: "Capture Photo",
    recordVideo: "Record Video",
    submit: "Submit",
    
    // Status
    pending: "Pending Review",
    approved: "Approved",
    rejected: "Rejected",
    
    // General
    dashboard: "Dashboard",
    submit: "Submit",
    history: "History",
    profile: "Profile",
  },
  hi: {
    // Login
    login: "लॉगिन",
    phoneNumber: "फ़ोन नंबर",
    password: "पासवर्ड",
    enterOTP: "OTP दर्ज करें",
    loginWithOTP: "OTP से लॉगिन करें",
    
    // Dashboard
    welcomeBack: "स्वागत है",
    currentLoan: "वर्तमान ऋण",
    viewDetails: "विवरण देखें",
    uploadProof: "प्रमाण अपलोड करें",
    loanAmount: "ऋण राशि",
    disbursalDate: "वितरण तिथि",
    purpose: "उद्देश्य",
    status: "स्थिति",
    
    // Submit
    submitLoanProof: "ऋण प्रमाण जमा करें",
    loanId: "ऋण ID",
    location: "स्थान",
    enableLocation: "स्थान सक्षम करें",
    capturePhoto: "फोटो लें",
    recordVideo: "वीडियो रिकॉर्ड करें",
    submit: "जमा करें",
    
    // Status
    pending: "समीक्षाधीन",
    approved: "स्वीकृत",
    rejected: "अस्वीकृत",
    
    // General
    dashboard: "डैशबोर्ड",
    submit: "जमा करें",
    history: "इतिहास",
    profile: "प्रोफ़ाइल",
  }
};
