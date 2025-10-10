import { useState } from "react";
import { Badge } from "./ui/badge";
import { Calendar, ChevronDown, ChevronUp, MapPin, Clock, FileText, Search } from "lucide-react";
import { Button } from "./ui/button";
import { LoanTrackingTimeline, VerificationStep, LoanVerificationStatus } from "./LoanTrackingTimeline";
import { useLanguage } from "./LanguageContext";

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
  // Verification tracking timestamps
  verificationStep?: VerificationStep;
  uploadedAt?: string;
  aiValidatedAt?: string;
  officerReviewedAt?: string;
  finalizedAt?: string;
}

interface LoanHistoryTabProps {
  loans: Loan[];
}

export function LoanHistoryTab({ loans }: LoanHistoryTabProps) {
  const { t } = useLanguage();
  const [expandedLoan, setExpandedLoan] = useState<string | null>(null);

  // Search / Sort / Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "amount" | "purpose">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterPurpose, setFilterPurpose] = useState("");
  const [filterDateFrom, setFilterDateFrom] = useState<string | null>(null);
  const [filterDateTo, setFilterDateTo] = useState<string | null>(null);
  const [filterAmountMin, setFilterAmountMin] = useState<number | null>(null);
  const [filterAmountMax, setFilterAmountMax] = useState<number | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-success text-white hover:bg-success border-success/20">
            {t("approved")}
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-destructive text-white hover:bg-destructive border-destructive/20">
            {t("rejected")}
          </Badge>
        );
      default:
        return (
          <Badge className="bg-warning text-warning-foreground hover:bg-warning border-warning/20">
            {t("pending")}
          </Badge>
        );
    }
  };

  const toggleExpand = (loanId: string) => {
    console.log('toggleExpand called for', loanId, 'previous expanded:', expandedLoan);
    setExpandedLoan(expandedLoan === loanId ? null : loanId);
  };

  // Helpers for filtering/sorting
  const parseAmount = (amountStr: string) => {
    if (!amountStr) return 0;
    const digits = amountStr.replace(/[^0-9.-]+/g, "");
    const n = Number(digits);
    return Number.isFinite(n) ? n : 0;
  };

  const parseDate = (d: string | undefined) => {
    if (!d) return null;
    const parsed = Date.parse(d);
    return isNaN(parsed) ? null : new Date(parsed);
  };

  const normalizedLoans = loans.map(l => ({ ...l }));

  const filteredAndSortedLoans = normalizedLoans
    .filter(loan => {
      // search by id or purpose
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!loan.id.toLowerCase().includes(q) && !loan.purpose.toLowerCase().includes(q)) return false;
      }

      if (filterPurpose && !loan.purpose.toLowerCase().includes(filterPurpose.toLowerCase())) return false;

      if (filterDateFrom) {
        const from = Date.parse(filterDateFrom);
        const d = parseDate(loan.disbursalDate);
        if (!d || d.getTime() < from) return false;
      }

      if (filterDateTo) {
        const to = Date.parse(filterDateTo);
        const d = parseDate(loan.disbursalDate);
        if (!d || d.getTime() > to) return false;
      }

      const amt = parseAmount(loan.amount);
      if (filterAmountMin !== null && amt < filterAmountMin) return false;
      if (filterAmountMax !== null && amt > filterAmountMax) return false;

      return true;
    })
    .sort((a, b) => {
      if (sortBy === "date") {
        const da = parseDate(a.disbursalDate)?.getTime() ?? 0;
        const db = parseDate(b.disbursalDate)?.getTime() ?? 0;
        return sortOrder === "asc" ? da - db : db - da;
      }
      if (sortBy === "amount") {
        const aa = parseAmount(a.amount);
        const ab = parseAmount(b.amount);
        return sortOrder === "asc" ? aa - ab : ab - aa;
      }
      // purpose
      const pa = a.purpose.toLowerCase();
      const pb = b.purpose.toLowerCase();
      if (pa < pb) return sortOrder === "asc" ? -1 : 1;
      if (pa > pb) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  const getLoanVerificationStatus = (loan: Loan): LoanVerificationStatus => {
    return {
      currentStep: loan.verificationStep || (loan.status === "approved" ? "approved" : loan.status === "rejected" ? "rejected" : "uploaded"),
      uploadedAt: loan.uploadedAt || loan.timestamp,
      aiValidatedAt: loan.aiValidatedAt,
      officerReviewedAt: loan.officerReviewedAt,
      finalizedAt: loan.finalizedAt,
      officerRemarks: loan.officerRemarks,
      location: loan.location,
      // pass through whatever shape we received; LoanTrackingTimeline will normalize
      uploadedProofs: (loan as any).uploadedProofs,
    };
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Sticky Header with Dark Mode Support */}
      <div className="sticky top-0 z-10 glass-card px-5 pt-8 pb-4 shadow-sm border-b border-border">
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-primary dark:text-primary" />
          <h2 className="text-foreground dark:text-foreground">{t("loanHistory")}</h2>
        </div>
        <p className="text-sm text-muted-foreground dark:text-muted-foreground mt-1">
          {t("verificationTracking")}
        </p>
      </div>
      
      <div className="px-5 pb-8 pt-4">
        {/* Controls: Search, Sort, Filter */}
        <div className="mb-4 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              {/* icon z-index lowered so it doesn't cover the placeholder text visually */}
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-0" />
              <input
                aria-label="Search history"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Loan ID or Purpose..."
                className="relative z-10 h-10 w-full rounded-xl border border-border bg-input-background pr-4 text-sm placeholder:text-muted-foreground"
                style={{ minWidth: 0, paddingLeft: 48 }}
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="relative inline-block text-left">
                  <button className="h-10 px-3 rounded-xl border border-border bg-input-background text-sm" onClick={() => setFilterOpen(false)}>
                    Sort: {sortBy === 'date' ? 'Date' : sortBy === 'amount' ? 'Amount' : 'Purpose'}
                  </button>
                  <div className="absolute right-0 mt-2 w-44 rounded-xl bg-background border border-border shadow-lg p-2 hidden group-hover:block">
                    <button className="w-full text-left px-2 py-1 rounded hover:bg-muted/10" onClick={() => setSortBy('date')}>Date</button>
                    <button className="w-full text-left px-2 py-1 rounded hover:bg-muted/10" onClick={() => setSortBy('amount')}>Amount</button>
                    <button className="w-full text-left px-2 py-1 rounded hover:bg-muted/10" onClick={() => setSortBy('purpose')}>Purpose</button>
                  </div>
                </div>
              </div>

              <div className="relative">
                <button className="h-10 px-3 rounded-xl border border-border bg-input-background text-sm" onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>{sortOrder === 'asc' ? 'Asc' : 'Desc'}</button>
              </div>

              <button onClick={() => setFilterOpen(!filterOpen)} className="h-10 px-3 rounded-xl bg-accent/50 border border-border">Filter</button>
            </div>
          </div>

          {filterOpen && (
            <div className="p-3 rounded-xl border border-border bg-muted/10 grid grid-cols-1 gap-3">
              <div className="grid grid-cols-3 gap-3">
                <input placeholder="Purpose contains..." value={filterPurpose} onChange={e => setFilterPurpose(e.target.value)} className="col-span-1 rounded-xl border border-border px-3 h-10" />
                <input type="text" placeholder="From (YYYY-MM-DD)" value={filterDateFrom ?? ""} onChange={e => setFilterDateFrom(e.target.value || null)} className="col-span-1 rounded-xl border border-border px-3 h-10" />
                <input type="text" placeholder="To (YYYY-MM-DD)" value={filterDateTo ?? ""} onChange={e => setFilterDateTo(e.target.value || null)} className="col-span-1 rounded-xl border border-border px-3 h-10" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input type="number" placeholder="Min Amount" value={filterAmountMin ?? ""} onChange={e => setFilterAmountMin(e.target.value ? Number(e.target.value) : null)} className="rounded-xl border border-border px-3 h-10" />
                <input type="number" placeholder="Max Amount" value={filterAmountMax ?? ""} onChange={e => setFilterAmountMax(e.target.value ? Number(e.target.value) : null)} className="rounded-xl border border-border px-3 h-10" />
                <div className="flex items-center gap-2">
                  <button onClick={() => { setFilterPurpose(''); setFilterDateFrom(null); setFilterDateTo(null); setFilterAmountMin(null); setFilterAmountMax(null); }} className="px-3 h-10 rounded-xl border border-border">Clear</button>
                </div>
              </div>
            </div>
          )}
        </div>
        {loans.length === 0 ? (
          <div className="glass-card rounded-2xl shadow-premium p-8 text-center animate-slide-up">
            <div className="w-20 h-20 bg-muted/30 dark:bg-muted/20 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Clock className="w-10 h-10 text-muted-foreground dark:text-muted-foreground" />
            </div>
            <h3 className="text-foreground dark:text-foreground mb-2">{t("noLoansRequireVerification")}</h3>
            <p className="text-muted-foreground dark:text-muted-foreground">
              {t("allLoansVerified")}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {loans.map((loan, index) => (
              <div
                key={loan.id}
                className="glass-card rounded-2xl shadow-premium overflow-hidden animate-slide-up transition-smooth hover:shadow-premium-lg border border-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card Header */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                          {t("loanId")}: {loan.id}
                        </p>
                        {getStatusBadge(loan.status)}
                      </div>
                      <p className="text-primary dark:text-primary mb-1">₹{loan.amount}</p>
                      <p className="text-sm text-foreground dark:text-foreground">{loan.purpose}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground dark:text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{loan.disbursalDate}</span>
                  </div>

                  {/* Bank and Scheme Info */}
                  <div className="mb-3 p-3 rounded-lg bg-accent/50 dark:bg-accent/30 border border-border">
                    <p className="text-xs text-muted-foreground dark:text-muted-foreground mb-1">{t("bankName")}</p>
                    <p className="text-sm text-foreground dark:text-foreground">{loan.bankName}</p>
                    <p className="text-xs text-muted-foreground dark:text-muted-foreground mt-2">Scheme: {loan.scheme}</p>
                  </div>

                  <Button
                    onClick={() => toggleExpand(loan.id)}
                    variant="ghost"
                    className="w-full justify-between h-10 rounded-xl hover:bg-accent dark:hover:bg-accent transition-smooth active:scale-95 text-foreground dark:text-foreground"
                  >
                    <span className="text-sm text-primary dark:text-primary">
                      {expandedLoan === loan.id ? `${t("viewDetails")} ▲` : `${t("trackingDetails")} ▼`}
                    </span>
                    {expandedLoan === loan.id ? (
                      <ChevronUp className="w-4 h-4 text-primary dark:text-primary" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-primary dark:text-primary" />
                    )}
                  </Button>
                </div>

                {/* Expanded Details with Tracking Timeline */}
                {expandedLoan === loan.id && (
                  <div className="border-t border-border bg-muted/30 dark:bg-muted/10 p-5">
                    {/* Verification Tracking Timeline */}
                    <div className="mb-6">
                      <h4 className="text-foreground dark:text-foreground mb-4 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {t("verificationTracking")}
                      </h4>
                      <LoanTrackingTimeline status={getLoanVerificationStatus(loan)} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
