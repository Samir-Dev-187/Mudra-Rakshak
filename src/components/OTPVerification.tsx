import { useState, useRef, useEffect, useCallback, KeyboardEvent, ClipboardEvent } from "react";
import { Button } from "./ui/button";
import { Smartphone, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";

interface OTPVerificationProps {
  phoneNumber: string;
  onVerify: (otp: string) => void;
  onResend: () => void;
}

export function OTPVerification({ phoneNumber, onVerify, onResend }: OTPVerificationProps) {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer for resend
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Auto-verify when all 6 digits are entered
  useEffect(() => {
    const isComplete = otp.every(digit => digit !== "");
    if (isComplete && !isVerifying && !hasError && !isVerified) {
      // Auto-submit after a brief delay
      const timer = setTimeout(() => {
        handleVerify();
      }, 300);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp, isVerifying, hasError, isVerified]);

  const handleChange = (index: number, value: string) => {
    // Only allow numeric input
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setHasError(false);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        // Move to previous input if current is empty
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current input
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
    
    // Handle left/right arrow keys
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    
    // Check if pasted data is 6 digits
    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split("");
      setOtp(newOtp);
      setHasError(false);
      // Focus last input
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = () => {
    if (isVerifying || isVerified) return;
    
    const otpString = otp.join("");
    if (otpString.length !== 6) return;
    
    setIsVerifying(true);
    
    // Simulate verification
    setTimeout(() => {
      // For demo: accept "123456" as valid
      if (otpString === "123456") {
        setIsVerified(true);
        setIsVerifying(false);
        
        // Wait to show checkmark, then navigate with slide animation
        setTimeout(() => {
          onVerify(otpString);
        }, 1200);
      } else {
        setHasError(true);
        setIsVerifying(false);
        // Shake animation
        const container = document.getElementById("otp-container");
        if (container) {
          container.classList.add("animate-shake");
          setTimeout(() => {
            container.classList.remove("animate-shake");
          }, 500);
        }
      }
    }, 1500);
  };

  const handleResendOTP = () => {
    setCanResend(false);
    setResendTimer(30);
    setOtp(["", "", "", "", "", ""]);
    setHasError(false);
    inputRefs.current[0]?.focus();
    onResend();
  };

  const isOTPComplete = otp.every(digit => digit !== "");

  return (
    <div className="w-full max-w-md mx-auto px-6 py-8 animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-[#1E88E5] to-[#2E7D32] rounded-full mx-auto mb-4 flex items-center justify-center shadow-premium-lg">
          <Smartphone className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-gray-800 text-2xl mb-2">Enter OTP</h2>
        <p className="text-gray-600 text-sm">
          We've sent a 6-digit code to<br />
          <span className="text-[#1E88E5]">{phoneNumber}</span>
        </p>
      </div>

      {/* OTP Input Boxes */}
      <div id="otp-container" className="mb-6">
        <div className="flex justify-center gap-3 mb-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(index, e.target.value)}
              onKeyDown={e => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className={`w-12 h-14 text-center text-2xl rounded-xl border-2 transition-all duration-200 ${
                hasError 
                  ? "border-[#D32F2F] bg-red-50 text-red-600" 
                  : digit 
                  ? "border-[#2E7D32] bg-green-50 text-gray-800" 
                  : "border-gray-300 bg-white text-gray-800 focus:border-[#1E88E5] focus:bg-blue-50"
              } outline-none focus:ring-2 focus:ring-[#1E88E5]/20`}
              disabled={isVerifying}
            />
          ))}
        </div>
        
        {/* Hint Text */}
        {!hasError && (
          <p className="text-xs text-gray-400 text-center">
            Paste your 6-digit code or type it manually
          </p>
        )}
      </div>

      {/* Error Message */}
      {hasError && (
        <div className="mb-6 bg-red-50 rounded-xl p-4 border border-red-100 animate-fade-in">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-[#D32F2F] flex-shrink-0" />
            <div>
              <p className="text-sm text-red-700">Invalid OTP</p>
              <p className="text-xs text-red-600">Please check and try again. Use 123456 for demo.</p>
            </div>
          </div>
        </div>
      )}

      {/* Verifying State */}
      {isVerifying && !isVerified && (
        <div className="mb-6 bg-blue-50 rounded-xl p-4 border border-blue-100 animate-fade-in">
          <div className="flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-3 border-[#1E88E5] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm text-[#1E88E5]">Verifying OTP...</p>
          </div>
        </div>
      )}

      {/* Verified Success State */}
      {isVerified && (
        <div className="mb-6 bg-green-50 rounded-xl p-4 border border-green-200 animate-fade-in">
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-8 bg-[#2E7D32] rounded-full flex items-center justify-center animate-check-pop">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm text-[#2E7D32]">OTP Verified Successfully!</p>
          </div>
        </div>
      )}

      {/* Verify Button */}
      <Button
        onClick={handleVerify}
        disabled={!isOTPComplete || isVerifying || isVerified}
        className="w-full h-14 rounded-xl mb-6 bg-gradient-to-r from-[#1E88E5] to-[#2E7D32] hover:from-[#1976D2] hover:to-[#1B5E20] text-white disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
      >
        {isVerified ? (
          <span className="flex items-center justify-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Verified!
          </span>
        ) : isVerifying ? (
          "Verifying..."
        ) : (
          "Verify OTP"
        )}
      </Button>

      {/* Resend OTP */}
      <div className="text-center">
        {canResend ? (
          <Button
            onClick={handleResendOTP}
            variant="outline"
            className="h-12 px-6 rounded-xl border-2 border-[#1E88E5] text-[#1E88E5] hover:bg-blue-50"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Resend OTP
          </Button>
        ) : (
          <div className="bg-gray-50 rounded-xl px-6 py-3 inline-flex items-center gap-2">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
            <p className="text-sm text-gray-600">
              Resend in <span className="text-[#1E88E5]">{resendTimer}s</span>
            </p>
          </div>
        )}
      </div>

      {/* SMS Hint */}
      <div className="mt-6 bg-yellow-50 rounded-xl p-4 border border-yellow-100">
        <p className="text-xs text-gray-600 text-center">
          💡 SMS might take up to 2 minutes to arrive
        </p>
      </div>
    </div>
  );
}
