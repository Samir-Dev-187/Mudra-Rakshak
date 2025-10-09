import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Calendar, MapPin, Clock, Building2, FileText } from "lucide-react";
import { LoanTrackingTimeline, LoanVerificationStatus } from "./LoanTrackingTimeline";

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
  verificationStep?: "uploaded" | "ai-validation" | "officer-review" | "approved" | "rejected";
  uploadedAt?: string;
  aiValidatedAt?: string;
  officerReviewedAt?: string;
  finalizedAt?: string;
}

interface LoanDetailModalProps {
  loan: Loan | null;
  isOpen: boolean;
  onClose: () => void;
}

export function LoanDetailModal({ loan, isOpen, onClose }: LoanDetailModalProps) {
  if (!loan) return null;

  const verificationStatus: LoanVerificationStatus = {
    currentStep: (loan.verificationStep as any) || (loan.status === 'approved' ? 'approved' : loan.status === 'rejected' ? 'rejected' : 'uploaded'),
    uploadedAt: loan.uploadedAt || loan.timestamp,
    aiValidatedAt: (loan as any).aiValidatedAt,
    officerReviewedAt: (loan as any).officerReviewedAt,
    finalizedAt: (loan as any).finalizedAt,
    officerRemarks: loan.officerRemarks,
    location: loan.location,
    uploadedProofs: loan.uploadedProofs,
  };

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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md rounded-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Loan Details</DialogTitle>
          <DialogDescription>
            Complete information about your loan application
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">
          {/* Status */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Status</p>
            {getStatusBadge(loan.status)}
          </div>

          {/* Amount */}
          <div>
            <p className="text-sm text-gray-500 mb-1">Loan Amount</p>
            <p className="text-3xl text-[#1E88E5]">₹{loan.amount}</p>
          </div>

          {/* Details Grid */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-[#1E88E5]" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Loan ID</p>
                <p className="text-gray-800">{loan.id}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5 text-[#1E88E5]" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Bank Name</p>
                <p className="text-gray-800">{loan.bankName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-[#1E88E5]" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Scheme</p>
                <p className="text-gray-800">{loan.scheme}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-[#1E88E5]" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Disbursal Date</p>
                <p className="text-gray-800">{loan.disbursalDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-[#1E88E5]" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Purpose</p>
                <p className="text-gray-800">{loan.purpose}</p>
              </div>
            </div>
          </div>

          {/* Location & Timestamp */}
          {loan.location && loan.timestamp && (
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-start gap-2 mb-3">
                <MapPin className="w-4 h-4 text-[#1E88E5] mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Submission Location</p>
                  <p className="text-sm text-gray-800">{loan.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>{loan.timestamp}</span>
              </div>
            </div>
          )}

          {/* Uploaded Proofs */}
          {loan.uploadedProofs && loan.uploadedProofs.length > 0 && (
            <div>
              <p className="text-sm text-gray-500 mb-3">Uploaded Proofs</p>
              <div className="grid grid-cols-3 gap-3">
                {loan.uploadedProofs.map((proof, index) => (
                  <div
                    key={index}
                    className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200"
                  >
                    <span className="text-3xl">
                      {proof.includes("video") ? "📹" : "📷"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Verification Tracking Timeline */}
          <div>
            <h4 className="text-sm text-gray-700 mb-3">Verification Tracking</h4>
            <LoanTrackingTimeline status={verificationStatus} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
