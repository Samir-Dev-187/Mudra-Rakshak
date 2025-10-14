import { useState } from "react";
import { Badge } from "./ui/badge";
import { Calendar, ChevronDown, ChevronUp, Clock, FileText, Search, Filter, ArrowUpNarrowWide, ArrowDownWideNarrow, Check } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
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

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "approved" | "pending" | "rejected">("all");
  const [sortBy, setSortBy] = useState("date-desc");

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
    setExpandedLoan(expandedLoan === loanId ? null : loanId);
  };

  const filteredAndSortedLoans = loans
    .filter(loan =>
      (loan.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
       loan.purpose.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (filterStatus === 'all' || loan.status === filterStatus)
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return new Date(a.disbursalDate).getTime() - new Date(b.disbursalDate).getTime();
        case 'amount-asc':
          return parseFloat(a.amount.replace(/,/g, '')) - parseFloat(b.amount.replace(/,/g, ''));
        case 'amount-desc':
          return parseFloat(b.amount.replace(/,/g, '')) - parseFloat(a.amount.replace(/,/g, ''));
        case 'date-desc':
        default:
          return new Date(b.disbursalDate).getTime() - new Date(a.disbursalDate).getTime();
      }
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
        <div className="sticky top-[108px] z-10 glass-card p-4 mb-4 rounded-2xl border border-border">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by Loan ID or Purpose..."
                className="h-11 w-full rounded-xl border border-border bg-input-background pl-12 pr-4"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filter and Sort Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-11 rounded-xl">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter & Sort
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                className="w-56 glass-card rounded-2xl border border-border shadow-premium-lg p-2 animate-slide-up" 
                align="end"
              >
                <DropdownMenuLabel className="px-2 py-1.5 text-sm font-semibold text-gray-800 dark:text-gray-200">Filter by Status</DropdownMenuLabel>
                <DropdownMenuGroup>
                  {['all', 'approved', 'pending', 'rejected'].map(status => (
                    <DropdownMenuItem key={status} onSelect={() => setFilterStatus(status as any)} className="flex justify-between items-center rounded-lg cursor-pointer">
                      <span className="capitalize text-gray-700 dark:text-gray-300">{status}</span>
                      {filterStatus === status && <Check className="w-4 h-4 text-primary" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
                <DropdownMenuSeparator className="my-1 bg-border" />
                <DropdownMenuLabel className="px-2 py-1.5 text-sm font-semibold text-gray-800 dark:text-gray-200">Sort By</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem onSelect={() => setSortBy('date-desc')} className="flex justify-between items-center rounded-lg cursor-pointer">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <ArrowDownWideNarrow className="w-4 h-4" />
                      Newest Date
                    </div>
                    {sortBy === 'date-desc' && <Check className="w-4 h-4 text-primary" />}
                  </DropdownMenuItem>
                   <DropdownMenuItem onSelect={() => setSortBy('date-asc')} className="flex justify-between items-center rounded-lg cursor-pointer">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <ArrowUpNarrowWide className="w-4 h-4" />
                      Oldest Date
                    </div>
                    {sortBy === 'date-asc' && <Check className="w-4 h-4 text-primary" />}
                  </DropdownMenuItem>
                   <DropdownMenuItem onSelect={() => setSortBy('amount-desc')} className="flex justify-between items-center rounded-lg cursor-pointer">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <ArrowDownWideNarrow className="w-4 h-4" />
                      Amount (High-Low)
                    </div>
                    {sortBy === 'amount-desc' && <Check className="w-4 h-4 text-primary" />}
                  </DropdownMenuItem>
                   <DropdownMenuItem onSelect={() => setSortBy('amount-asc')} className="flex justify-between items-center rounded-lg cursor-pointer">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <ArrowUpNarrowWide className="w-4 h-4" />
                      Amount (Low-High)
                    </div>
                    {sortBy === 'amount-asc' && <Check className="w-4 h-4 text-primary" />}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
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
            {filteredAndSortedLoans.map((loan, index) => (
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