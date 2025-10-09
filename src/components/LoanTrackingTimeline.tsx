import { CheckCircle2, Circle, Clock, XCircle, Upload, Bot, UserCheck, FileCheck } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export type VerificationStep = "uploaded" | "ai-validation" | "officer-review" | "approved" | "rejected";

export interface LoanVerificationStatus {
  currentStep: VerificationStep;
  uploadedAt?: string;
  aiValidatedAt?: string;
  officerReviewedAt?: string;
  finalizedAt?: string;
  officerRemarks?: string;
  location?: string;
  uploadedProofs?: string | string[];
}

interface LoanTrackingTimelineProps {
  status: LoanVerificationStatus;
  compact?: boolean;
}

export function LoanTrackingTimeline({ status, compact = false }: LoanTrackingTimelineProps) {
  const { t } = useLanguage();

  // Debugging: log status to help trace why timeline may not render
  // (remove or guard this in production)
  try {
    // eslint-disable-next-line no-console
    console.log('LoanTrackingTimeline status:', status);
  } catch (e) {
    // ignore
  }

  const steps = [
    {
      id: "uploaded" as VerificationStep,
      icon: Upload,
      title: t("submissionUploaded"),
      subtitle: t("geoTaggedDataReceived"),
      timestamp: status.uploadedAt,
    },
    {
      id: "ai-validation" as VerificationStep,
      icon: Bot,
      title: t("aiValidationComplete"),
      subtitle: t("aiPoweredDetectionCleared"),
      timestamp: status.aiValidatedAt,
    },
    {
      id: "officer-review" as VerificationStep,
      icon: UserCheck,
      title: t("officerReview"),
      subtitle: t("awaitingRemoteApproval"),
      timestamp: status.officerReviewedAt,
    },
    {
      id: status.currentStep === "rejected" ? "rejected" : ("approved" as VerificationStep),
      icon: status.currentStep === "rejected" ? XCircle : FileCheck,
      title: status.currentStep === "rejected" ? t("rejected") : t("finalApproval"),
      subtitle: status.currentStep === "rejected" ? t("verificationFailed") : t("verificationApproved"),
      timestamp: status.finalizedAt,
    },
  ];

  const getStepStatus = (stepId: VerificationStep) => {
    const stepOrder: VerificationStep[] = ["uploaded", "ai-validation", "officer-review", "approved", "rejected"];
    const currentIndex = stepOrder.indexOf(status.currentStep);
    const stepIndex = stepOrder.indexOf(stepId);

    if (stepId === "rejected" && status.currentStep === "rejected") {
      return "rejected";
    }

    if (stepId === "approved" && status.currentStep === "approved") {
      return "completed";
    }

    if (stepIndex < currentIndex || (stepIndex === currentIndex && status.currentStep !== "rejected")) {
      return "completed";
    }

    if (stepIndex === currentIndex && status.currentStep !== "rejected" && status.currentStep !== "approved") {
      return "current";
    }

    return "pending";
  };

  return (
    <div className={`${compact ? "space-y-2" : "space-y-4"}`}>
      {steps.map((step, index) => {
        const stepStatus = getStepStatus(step.id);
        const isLast = index === steps.length - 1;

        // Skip rejected step if status is not rejected
        if (step.id === "rejected" && status.currentStep !== "rejected") {
          return null;
        }

        // Skip approved step if status is rejected
        if (step.id === "approved" && status.currentStep === "rejected") {
          return null;
        }

        return (
          <div key={step.id} className="relative">
            <div className={`flex items-start gap-3 ${compact ? "" : "pb-2"}`}>
              {/* Icon Container */}
              <div className="relative flex-shrink-0">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    stepStatus === "completed"
                      ? "bg-success/10 dark:bg-success/20 border-2 border-success"
                      : stepStatus === "current"
                      ? "bg-primary/10 dark:bg-primary/20 border-2 border-primary animate-pulse"
                      : stepStatus === "rejected"
                      ? "bg-destructive/10 dark:bg-destructive/20 border-2 border-destructive"
                      : "bg-muted/30 dark:bg-muted/20 border-2 border-border"
                  }`}
                >
                  {stepStatus === "completed" ? (
                    <CheckCircle2 className="w-5 h-5 text-success" />
                  ) : stepStatus === "current" ? (
                    <Clock className="w-5 h-5 text-primary animate-pulse" />
                  ) : stepStatus === "rejected" ? (
                    <XCircle className="w-5 h-5 text-destructive" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground/40 dark:text-muted-foreground/30" />
                  )}
                </div>

                {/* Connector Line */}
                {!isLast && (
                  <div
                    className={`absolute left-1/2 top-10 w-0.5 h-8 -translate-x-1/2 transition-all ${
                      stepStatus === "completed"
                        ? "bg-success"
                        : stepStatus === "current"
                        ? "bg-gradient-to-b from-success to-border"
                        : "bg-border dark:bg-border"
                    }`}
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pt-1">
                <h4
                  className={`transition-colors ${
                    stepStatus === "completed"
                      ? "text-foreground dark:text-foreground"
                      : stepStatus === "current"
                      ? "text-primary dark:text-primary"
                      : stepStatus === "rejected"
                      ? "text-destructive dark:text-destructive"
                      : "text-muted-foreground/60 dark:text-muted-foreground/50"
                  }`}
                >
                  {step.title}
                </h4>
                {!compact && (
                  <p
                    className={`text-sm mt-0.5 transition-colors ${
                      stepStatus === "pending"
                        ? "text-muted-foreground/50 dark:text-muted-foreground/40"
                        : "text-muted-foreground dark:text-muted-foreground"
                    }`}
                  >
                    {step.subtitle}
                  </p>
                )}
                {step.timestamp && (
                  <p className="text-xs text-muted-foreground dark:text-muted-foreground mt-1">
                    {step.timestamp}
                  </p>
                )}
              </div>

              {/* Status Badge */}
              <div className="flex-shrink-0">
                {stepStatus === "completed" && (
                  <span className="text-xs px-2 py-1 rounded-full bg-success/10 dark:bg-success/20 text-success border border-success/20">
                    {t("completed")}
                  </span>
                )}
                {stepStatus === "current" && (
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/10 dark:bg-primary/20 text-primary border border-primary/20">
                    {t("inProgress")}
                  </span>
                )}
                {stepStatus === "rejected" && (
                  <span className="text-xs px-2 py-1 rounded-full bg-destructive/10 dark:bg-destructive/20 text-destructive border border-destructive/20">
                    {t("rejected")}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Officer Remarks */}
      {status.officerRemarks && (
        <div className="mt-4 p-3 rounded-lg bg-accent/50 dark:bg-accent/30 border border-border">
          <h5 className="text-sm text-foreground dark:text-foreground mb-1">{t("officerRemarks")}:</h5>
          <p className="text-sm text-muted-foreground dark:text-muted-foreground">{status.officerRemarks}</p>
        </div>
      )}

          {/* Uploaded Proofs */}
          {/**
           * Normalize uploadedProofs here: backend sometimes stores a CSV string,
           * or an array. Convert to array so .map() is safe and won't crash the UI.
           */}
          {(() => {
            const proofs: string[] = Array.isArray(status.uploadedProofs)
              ? status.uploadedProofs
              : typeof status.uploadedProofs === "string"
              ? (status.uploadedProofs as string).split(",").map((s: string) => s.trim()).filter(Boolean)
              : [];

            if (proofs.length === 0 || compact) return null;

            return (
              <div className="mt-4 p-3 rounded-lg bg-muted/30 dark:bg-muted/20 border border-border">
                <h5 className="text-sm text-foreground dark:text-foreground mb-2">{t("uploadedProofs")}:</h5>
                <div className="flex flex-wrap gap-2">
                  {proofs.map((proof, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 rounded bg-background dark:bg-background border border-border text-foreground dark:text-foreground"
                    >
                      {proof}
                    </span>
                  ))}
                </div>
              </div>
            );
          })()}

      {/* Location */}
      {status.location && !compact && (
        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground dark:text-muted-foreground">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{status.location}</span>
        </div>
      )}
    </div>
  );
}