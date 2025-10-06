import { useState, useEffect } from "react";
import { Shield, CheckCircle2, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import cloudflareIcon from "figma:asset/f7074c755a269d15e1fe438b205f0329a7bc2ca3.png";

interface CaptchaWidgetProps {
  onVerify: (verified: boolean) => void;
}

export function CaptchaWidget({ onVerify }: CaptchaWidgetProps) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleVerify = () => {
    if (isVerifying || isVerified) return; // Prevent multiple calls
    
    setIsVerifying(true);
    setShowError(false);

    // Simulate CAPTCHA verification (2 second delay)
    setTimeout(() => {
      // 90% success rate for demo
      const success = Math.random() > 0.1;
      
      setIsVerifying(false);
      setIsVerified(success);
      
      if (!success) {
        setShowError(true);
      }
      
      onVerify(success);
    }, 2000);
  };

  const handleRetry = () => {
    setIsVerified(false);
    setShowError(false);
  };

  return (
    <div className="w-full animate-slide-up">
      {/* CAPTCHA Card */}
      <div className={`bg-white rounded-2xl p-5 border-2 shadow-premium transition-all duration-300 ${
        showError ? "border-[#D32F2F]" : isVerified ? "border-[#2E7D32]" : "border-gray-200"
      }`}>
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            showError ? "bg-red-50" : isVerified ? "bg-green-50" : "bg-blue-50"
          }`}>
            {isVerified ? (
              <CheckCircle2 className="w-6 h-6 text-[#2E7D32]" />
            ) : (
              <Shield className={`w-6 h-6 ${showError ? "text-[#D32F2F]" : "text-[#1E88E5]"}`} />
            )}
          </div>
          <div className="flex-1">
            <h4 className="text-gray-800 mb-1">
              {isVerified ? "Verified Successfully" : "Verify you're human"}
            </h4>
            <div className="flex items-center gap-2">
              <img 
                src={cloudflareIcon} 
                alt="Cloudflare" 
                className="w-4 h-4"
              />
              <p className="text-xs text-gray-500">
                {isVerified ? "You can now proceed to login" : "Powered by Cloudflare • Privacy-friendly"}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Area */}
        {!isVerified ? (
          <div className="space-y-3">
            {/* Checkbox-style verification */}
            <button
              onClick={handleVerify}
              disabled={isVerifying}
              className={`w-full h-14 rounded-xl border-2 flex items-center justify-center gap-3 transition-all duration-200 ${
                isVerifying 
                  ? "bg-gray-50 border-gray-300 cursor-wait" 
                  : "bg-white border-gray-300 hover:border-[#1E88E5] hover:bg-blue-50/30 active:scale-98"
              }`}
            >
              {isVerifying ? (
                <>
                  <div className="w-5 h-5 border-3 border-[#1E88E5] border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-gray-600">Verifying...</span>
                </>
              ) : (
                <>
                  <div className="w-5 h-5 border-2 border-gray-400 rounded"></div>
                  <span className="text-gray-700">I'm not a robot</span>
                </>
              )}
            </button>

            {/* Error State */}
            {showError && (
              <div className="bg-red-50 rounded-xl p-3 border border-red-100 animate-fade-in">
                <div className="flex items-start gap-2">
                  <div className="text-xs text-red-700">
                    Verification failed. Please try again.
                  </div>
                  <Button
                    onClick={handleRetry}
                    variant="ghost"
                    size="sm"
                    className="ml-auto h-6 px-2 text-xs text-red-600 hover:text-red-700 hover:bg-red-100"
                  >
                    <RefreshCw className="w-3 h-3 mr-1" />
                    Retry
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Success State */
          <div className="bg-green-50 rounded-xl p-3 border border-green-100 animate-fade-in">
            <p className="text-xs text-green-700 text-center">
              ✓ Human verification complete
            </p>
          </div>
        )}

        {/* Privacy Notice */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center">
            Helps prevent fraud. Privacy-friendly.
          </p>
        </div>
      </div>
    </div>
  );
}
