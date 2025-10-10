import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, MapPin, Upload, ChevronRight } from "lucide-react";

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
  requiresVerification?: boolean;
}

// Props ko update karein
interface HomeTabProps {
  username: string;
  currentLoan: Loan | null;
  onViewDetails: () => void;
  onUploadProof: (loanId: string) => void;
  totalLoans: number;      // Naya prop
  pendingCount: number;    // Naya prop
}

export function HomeTab({
  username,
  currentLoan,
  onViewDetails,
  onUploadProof,
  totalLoans,
  pendingCount,
}: HomeTabProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-[#2E7D32] text-white hover:bg-[#2E7D32]">
            Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-[#D32F2F] text-white hover:bg-[#D32F2F]">
            Rejected
          </Badge>
        );
      default:
        return (
          <Badge className="bg-[#F9A825] text-black hover:bg-[#F9A825]">
            Pending Review
          </Badge>
        );
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-28">
      {/* Header - Sticky */}
      <div className="sticky top-0 z-10 glass-blue px-6 pt-12 pb-8 rounded-b-[2rem] shadow-premium-lg">
        <h1 className="text-white text-3xl mb-1 animate-slide-up">
          Welcome, {username} 👋
        </h1>
        <p className="text-white/90">Track your loan utilization with Mudra Rakshak</p>
        {/* Tricolor underline for branding */}
        <div className="flex mt-2 w-24">
          <div className="h-0.5 flex-1 bg-orange-400"></div>
          <div className="h-0.5 flex-1 bg-white"></div>
          <div className="h-0.5 flex-1 bg-green-400"></div>
        </div>
      </div>

      {/* Content with proper spacing */}
      <div className="px-5 pt-6">
        {/* Current Loan Card */}
        {currentLoan ? (
          <div className="glass-card rounded-2xl shadow-premium p-6 mb-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800 dark:text-gray-200 text-xl">Current Loan</h3>
              {getStatusBadge(currentLoan.status)}
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Loan Amount</p>
                <p className="text-3xl text-[#1E88E5]">₹{currentLoan.amount}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Disbursal Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <p className="text-gray-800 dark:text-gray-200">{currentLoan.disbursalDate}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Loan ID</p>
                  <p className="text-gray-800 dark:text-gray-200">{currentLoan.id}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Purpose</p>
                <p className="text-gray-800 dark:text-gray-200">{currentLoan.purpose}</p>
              </div>

              {currentLoan.location && currentLoan.timestamp && (
                <div className="bg-blue-50 dark:bg-blue-900/30 rounded-xl p-4 border border-blue-100 dark:border-blue-800">
                  <div className="flex items-start gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-[#1E88E5] mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                      <p className="text-sm text-gray-800 dark:text-gray-200">{currentLoan.location}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 ml-6">
                    Submitted: {currentLoan.timestamp}
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  onClick={onViewDetails}
                  variant="outline"
                  className="flex-1 h-12 rounded-xl border-[#1E88E5] text-[#1E88E5] hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-smooth active:scale-95"
                >
                  View Details
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
                {(currentLoan.status === "pending" || currentLoan.requiresVerification) && (
                  <Button
                    onClick={() => onUploadProof(currentLoan.id)}
                    className="flex-1 h-12 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white shadow-md hover:shadow-lg transition-smooth active:scale-95"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Proof
                  </Button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-card rounded-2xl shadow-premium p-8 mb-6 text-center animate-slide-up">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Calendar className="w-10 h-10 text-[#1E88E5]" />
            </div>
            <h3 className="text-gray-800 dark:text-gray-200 mb-2">No Active Loan</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              You don't have any active loans at the moment
            </p>
          </div>
        )}

        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6 animate-slide-up">
          <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] rounded-2xl p-5 text-white shadow-premium transition-smooth hover:scale-105 active:scale-95">
            <p className="text-sm opacity-90 mb-1">Total Loans</p>
            <p className="text-3xl">{totalLoans}</p>
          </div>
          <div className="bg-gradient-to-br from-[#F9A825] to-[#F57C00] rounded-2xl p-5 text-white shadow-premium transition-smooth hover:scale-105 active:scale-95">
            <p className="text-sm opacity-90 mb-1">Pending</p>
            <p className="text-3xl">{pendingCount}</p>
          </div>
        </div>

        {/* Guidelines */}
        <div className="glass-card rounded-2xl p-6 shadow-premium animate-slide-up">
          <h4 className="text-gray-800 dark:text-gray-200 mb-3">Important Guidelines</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-[#1E88E5] mt-0.5">•</span>
              <span>Upload genuine proof of asset purchase within 30 days</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E88E5] mt-0.5">•</span>
              <span>Ensure location services are enabled for geo-tagging</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E88E5] mt-0.5">•</span>
              <span>Keep all original receipts and bills for verification</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}