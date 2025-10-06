import { User, Phone, Mail, Hash, Briefcase, Calendar, Shield, LogOut, Globe } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";
import { Button } from "./ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { LanguageSelector } from "./LanguageSelector";
import { useLanguage, INDIAN_LANGUAGES } from "./LanguageContext";
import { DarkModeToggle } from "./DarkModeToggle";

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

interface ProfileTabProps {
  profile: UserProfile;
  onLogout: () => void;
}

export function ProfileTab({ profile, onLogout }: ProfileTabProps) {
  const { language, t } = useLanguage();
  const selectedLanguage = INDIAN_LANGUAGES.find(lang => lang.code === language);
  
  const profileFields = [
    { label: t('fullName'), value: profile.name, icon: User },
    { label: t('phoneNumber'), value: profile.phone, icon: Phone },
    { label: t('email'), value: profile.email, icon: Mail },
    { label: t('gender'), value: profile.gender, icon: User },
    { label: t('age'), value: `${profile.age} years`, icon: Calendar },
    { label: t('profession'), value: profile.profession, icon: Briefcase },
    { label: "Aadhaar ID", value: profile.aadhaarId, icon: Hash },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 glass-card px-5 pt-8 pb-4 shadow-sm">
        <h2 className="text-gray-800 dark:text-gray-200 text-2xl">{t('profile')}</h2>
      </div>
      
      <div className="px-5 pb-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-[#1E88E5] to-[#1976D2] rounded-2xl p-8 mb-5 text-center shadow-premium animate-slide-up">
          <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
            <User className="w-12 h-12 text-[#1E88E5]" />
          </div>
          <h3 className="text-white text-xl mb-1">{profile.name}</h3>
          <p className="text-white/80 text-sm">Loan Beneficiary</p>
        </div>

        {/* Read-only Notice */}
        <Alert className="mb-5 glass-card border-blue-200 dark:border-blue-800 rounded-2xl shadow-premium animate-slide-up">
          <Shield className="h-4 w-4 text-[#1E88E5]" />
          <AlertDescription className="text-sm text-gray-700 dark:text-gray-300 ml-2">
            This information is provided by the bank/agency and cannot be changed.
          </AlertDescription>
        </Alert>

        {/* Profile Details */}
        <div className="glass-card rounded-2xl shadow-premium overflow-hidden mb-5 animate-slide-up">
          {profileFields.map((field, index) => {
            const Icon = field.icon;
            return (
              <div
                key={field.label}
                className={`flex items-center gap-4 p-5 transition-smooth hover:bg-gray-50 dark:hover:bg-gray-800/50 ${
                  index !== profileFields.length - 1 ? "border-b border-gray-100 dark:border-gray-700" : ""
                }`}
              >
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#1E88E5]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-0.5">{field.label}</p>
                  <p className="text-gray-800 dark:text-gray-200">{field.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* DigiLocker Status */}
        <div className="glass-card rounded-2xl shadow-premium p-5 mb-5 animate-slide-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-50 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#2E7D32]" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-0.5">DigiLocker</p>
                <p className="text-gray-800 dark:text-gray-200">
                  {profile.digiLockerLinked ? "Linked" : "Not Linked"}
                </p>
              </div>
            </div>
            {profile.digiLockerLinked && (
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                <span className="text-[#2E7D32]">✓</span>
              </div>
            )}
          </div>
        </div>

        {/* Security Notice */}
        <div className="glass-card rounded-2xl p-5 border border-yellow-200 dark:border-yellow-800 shadow-premium animate-slide-up">
          <h4 className="text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
            <span className="text-yellow-600">⚠️</span>
            {t('securityNotice')}
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            For security reasons, you will be automatically logged out after 15 minutes of
            inactivity. Never share your login credentials with anyone.
          </p>
        </div>

        {/* Dark Mode Toggle */}
        <div className="glass-card rounded-2xl shadow-premium mt-5 animate-slide-up overflow-hidden">
          <DarkModeToggle />
        </div>

        {/* Language Selector */}
        <div className="glass-card rounded-2xl shadow-premium p-5 mt-5 animate-slide-up">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Globe className="w-5 h-5 text-[#1E88E5]" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-0.5">{t('language')}</p>
                <p className="text-gray-800 dark:text-gray-200">{selectedLanguage?.nativeName} ({selectedLanguage?.name})</p>
              </div>
            </div>
          </div>
          <LanguageSelector variant="profile" />
        </div>

        {/* Logout Button */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              className="w-full h-14 rounded-2xl border-2 border-[#D32F2F] text-[#D32F2F] hover:bg-red-50 transition-smooth active:scale-95 mt-5 animate-slide-up"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="max-w-sm mx-4 rounded-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                  <LogOut className="w-6 h-6 text-[#D32F2F]" />
                </div>
                <span>Logout Confirmation</span>
              </AlertDialogTitle>
              <AlertDialogDescription className="text-base">
                Are you sure you want to logout? You will need to login again to access your loan information.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-row gap-3">
              <AlertDialogCancel className="flex-1 h-12 rounded-xl">Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={onLogout}
                className="flex-1 h-12 rounded-xl bg-[#D32F2F] hover:bg-[#B71C1C] text-white"
              >
                Logout
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
