import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Shield, Phone, Lock, Eye, EyeOff, BadgeCheck, AlertCircle } from "lucide-react";
import { BannerSlider } from "./BannerSlider";
import { CaptchaWidget } from "./CaptchaWidget";
import { OTPVerification } from "./OTPVerification";
import { LanguageSelector } from "./LanguageSelector";
import { useLanguage } from "./LanguageContext";
import cloudflareIcon from "figma:asset/f7074c755a269d15e1fe438b205f0329a7bc2ca3.png";
import languagesIcon from "figma:asset/0f12975204dbf21c51f78fd82be515fe752387f4.png";
import appIcon from "figma:asset/feaec1ed4b371271ebb399eac4e26368651ddbff.png";

interface LoginScreenProps {
  onLogin: (username: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [phoneShake, setPhoneShake] = useState(false);
  const [passwordShake, setPasswordShake] = useState(false);
  const { t } = useLanguage();

  // Validation functions
  const validatePhone = (value: string): boolean => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(value);
  };

  const validatePassword = (value: string): boolean => {
    if (value.length < 8 || value.length > 16) return false;
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    return hasUpperCase && hasLowerCase && hasNumber && hasSymbol;
  };

  const isFormValid = validatePhone(phone) && validatePassword(password) && captchaVerified;

  const handlePhoneChange = (value: string) => {
    // Only allow numeric input
    const numericValue = value.replace(/\D/g, "").slice(0, 10);
    setPhone(numericValue);
    setPhoneError("");
  };

  const handlePhoneBlur = () => {
    setPhoneFocused(false);
    if (phone && !validatePhone(phone)) {
      setPhoneError("Please enter a valid 10-digit phone number.");
      setPhoneShake(true);
      setTimeout(() => setPhoneShake(false), 500);
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setPasswordError("");
  };

  const handlePasswordBlur = () => {
    setPasswordFocused(false);
    if (password && !validatePassword(password)) {
      setPasswordError("Password must be 8–16 characters with upper, lower, number, and symbol.");
      setPasswordShake(true);
      setTimeout(() => setPasswordShake(false), 500);
    }
  };

  const handleLogin = () => {
    if (isFormValid) {
      setShowOTP(true);
    }
  };

  const handleOTPVerify = (otp: string) => {
    // Extract name from phone (mock)
    const username = "Rajesh";
    onLogin(username);
  };

  const handleResendOTP = () => {
    console.log("Resending OTP...");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E88E5] via-[#1976D2] to-[#26C6DA] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#26C6DA]/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      {/* Language Selector */}
      <div className="absolute top-6 right-6 z-20">
        <LanguageSelector />
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        {/* Logo and Title */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-premium-lg mb-6 relative overflow-hidden">
            <img src={appIcon} alt="Mudra Rakshak" className="w-full h-full object-cover rounded-full relative z-10" />
          </div>
          <h1 className="text-white text-4xl mb-2">Mudra Rakshak</h1>
          {/* Tricolor underline */}
          <div className="flex justify-center mb-3">
            <div className="w-40 h-1 rounded-full overflow-hidden flex">
              <div className="flex-1 bg-orange-500"></div>
              <div className="flex-1 bg-white"></div>
              <div className="flex-1 bg-green-600"></div>
            </div>
          </div>
          <p className="text-white/90 text-sm">Secure Loan Tracking Made Easy</p>
        </div>

        {/* Auto-Sliding Banner */}
        <BannerSlider />

        {/* Login Card */}
        <div className="glass-card rounded-3xl shadow-premium-lg p-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl mb-2 text-center text-gray-800">Welcome Back</h2>
          <p className="text-center text-gray-500 text-sm mb-8">Sign in to continue</p>

          <div className="space-y-6">
            {/* Phone Number Field */}
            <div className="relative">
              <div className={`relative ${phoneShake ? 'animate-shake' : ''}`}>
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Phone className={`w-5 h-5 transition-smooth ${phoneError ? 'text-[#D32F2F]' : 'text-gray-400'}`} />
                </div>
                <Input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  onFocus={() => {
                    setPhoneFocused(true);
                    setPhoneError("");
                  }}
                  onBlur={handlePhoneBlur}
                  placeholder={phoneFocused || phone ? "" : "Phone Number"}
                  className={`h-14 pl-14 pr-4 rounded-2xl border-2 transition-smooth bg-gray-50 placeholder:text-gray-400 placeholder:transition-opacity placeholder:duration-200 ${
                    phoneError 
                      ? 'border-[#D32F2F] focus:border-[#D32F2F] focus:ring-0' 
                      : 'border-gray-200 focus:border-[#1E88E5] focus:ring-0'
                  }`}
                  maxLength={10}
                  aria-invalid={!!phoneError}
                />
              </div>
              {phoneError && (
                <div className="flex items-center gap-2 mt-2 text-[#D32F2F] animate-slide-down">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <p className="text-xs">{phoneError}</p>
                </div>
              )}
            </div>

            {/* Password Field */}
            <div className="relative">
              <div className={`relative ${passwordShake ? 'animate-shake' : ''}`}>
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Lock className={`w-5 h-5 transition-smooth ${passwordError ? 'text-[#D32F2F]' : 'text-gray-400'}`} />
                </div>
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  onFocus={() => {
                    setPasswordFocused(true);
                    setPasswordError("");
                  }}
                  onBlur={handlePasswordBlur}
                  placeholder={passwordFocused || password ? "" : "Password"}
                  className={`h-14 pl-14 pr-14 rounded-2xl border-2 transition-smooth bg-gray-50 placeholder:text-gray-400 placeholder:transition-opacity placeholder:duration-200 ${
                    passwordError 
                      ? 'border-[#D32F2F] focus:border-[#D32F2F] focus:ring-0' 
                      : 'border-gray-200 focus:border-[#1E88E5] focus:ring-0'
                  }`}
                  aria-invalid={!!passwordError}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-smooth z-10"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {passwordError && (
                <div className="flex items-start gap-2 mt-2 text-[#D32F2F] animate-slide-down">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p className="text-xs">{passwordError}</p>
                </div>
              )}
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <button className="text-sm text-[#1E88E5] hover:underline transition-smooth">
                {t('forgotPassword')}
              </button>
            </div>

            {/* CAPTCHA Widget */}
            <CaptchaWidget onVerify={setCaptchaVerified} />

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              disabled={!isFormValid}
              className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#1E88E5] to-[#2E7D32] hover:from-[#1976D2] hover:to-[#1B5E20] text-white shadow-lg hover:shadow-xl text-lg transition-smooth active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
              style={{
                boxShadow: isFormValid ? '0 8px 24px rgba(30, 136, 229, 0.3)' : 'none'
              }}
            >
              {t('loginSecurely')}
            </Button>
          </div>

          {/* Security Notice */}
          <div className="mt-6 flex items-start gap-3 bg-blue-50 rounded-2xl p-4 border border-blue-100">
            <BadgeCheck className="w-5 h-5 text-[#1E88E5] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-600">
              Your data is safe and secured with DigiLocker integration
            </p>
          </div>
        </div>

        {/* Government Badge */}
        <div className="mt-6 text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full">
            <Shield className="w-5 h-5 text-white" />
            <span className="text-white text-sm">Government Approved Platform</span>
          </div>
        </div>
      </div>

      {/* OTP Modal - Fullscreen on Mobile */}
      {showOTP && (
        <div className="fixed inset-0 z-50 bg-[#F8F9FA] animate-fade-in">
          <OTPVerification
            phoneNumber={phone}
            onVerify={handleOTPVerify}
            onResend={handleResendOTP}
          />
        </div>
      )}
    </div>
  );
}
