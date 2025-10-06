import { useEffect, useState } from "react";
import { CheckCircle2, Database, Bot, UserCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface SubmissionSuccessPopupProps {
  isOpen: boolean;
  onClose: () => void;
  loanId: string;
  hasMorePendingLoans: boolean;
  onSubmitAnother: () => void;
  duration?: number; // Auto-close duration in ms (default 3000)
}

export function SubmissionSuccessPopup({
  isOpen,
  onClose,
  loanId,
  hasMorePendingLoans,
  onSubmitAnother,
  duration = 3000,
}: SubmissionSuccessPopupProps) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [showSteps, setShowSteps] = useState([false, false, false]);

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setShowSteps([false, false, false]);
      return;
    }

    // Animate steps appearing sequentially
    const stepTimers = [
      setTimeout(() => setShowSteps([true, false, false]), 200),
      setTimeout(() => setShowSteps([true, true, false]), 400),
      setTimeout(() => setShowSteps([true, true, true]), 600),
    ];

    // Progress bar animation
    const startTime = Date.now();
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(newProgress);

      if (elapsed >= duration) {
        clearInterval(progressInterval);
        onClose();
      }
    }, 16); // ~60fps

    return () => {
      stepTimers.forEach(clearTimeout);
      clearInterval(progressInterval);
    };
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  const steps = [
    {
      icon: Database,
      title: t("dataUploaded"),
      subtitle: t("syncComplete"),
      color: "text-success",
      bgColor: "bg-success/10 dark:bg-success/20",
    },
    {
      icon: Bot,
      title: t("aiValidationInitiated"),
      subtitle: t("fraudDetectionActive"),
      color: "text-primary",
      bgColor: "bg-primary/10 dark:bg-primary/20",
    },
    {
      icon: UserCheck,
      title: t("queuedForReview"),
      subtitle: t("officerWillVerify"),
      color: "text-warning",
      bgColor: "bg-warning/10 dark:bg-warning/20",
    },
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 dark:bg-black/80 z-50 animate-fade-in"
        onClick={onClose}
      />

      {/* Popup */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div 
          className="glass-card rounded-xl w-full max-w-md shadow-premium-lg pointer-events-auto animate-scale-in overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Progress Bar */}
          <div className="h-1 bg-muted/30">
            <div
              className="h-full bg-gradient-to-r from-success via-primary to-warning transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="p-6">
            {/* Success Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-success/10 dark:bg-success/20 flex items-center justify-center animate-check-pop">
                <CheckCircle2 className="w-7 h-7 text-success" />
              </div>
              <div>
                <h3 className="text-foreground dark:text-foreground">{t("submissionSuccessful")}</h3>
                <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                  {t("loanId")}: {loanId}
                </p>
              </div>
            </div>

            {/* 3-Step Status Snapshot */}
            <div className="space-y-3 mb-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-300 ${
                    showSteps[index]
                      ? `${step.bgColor} opacity-100 translate-x-0`
                      : "opacity-0 translate-x-4"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full ${step.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <step.icon className={`w-5 h-5 ${step.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm text-foreground dark:text-foreground">{step.title}</h4>
                    <p className="text-xs text-muted-foreground dark:text-muted-foreground">{step.subtitle}</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 animate-check-pop" style={{ animationDelay: `${index * 200 + 400}ms` }} />
                </div>
              ))}
            </div>

            {/* Multi-Loan CTA */}
            {hasMorePendingLoans && (
              <button
                onClick={onSubmitAnother}
                className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-primary to-success text-white flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-98"
              >
                <span>{t("submitAnotherLoan")}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}

            {/* Auto-close hint */}
            <p className="text-center text-xs text-muted-foreground dark:text-muted-foreground mt-4">
              {t("autoClosing")}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
