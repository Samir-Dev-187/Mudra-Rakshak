import { useEffect, useState } from "react";
import { Shield, CheckCircle2 } from "lucide-react";
import appIcon from "figma:asset/feaec1ed4b371271ebb399eac4e26368651ddbff.png";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [stage, setStage] = useState<"logo" | "morph" | "complete">("logo");
  const [shouldExit, setShouldExit] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    const timer1 = setTimeout(() => {
      if (isMounted) setStage("morph");
    }, 800);
    
    const timer2 = setTimeout(() => {
      if (isMounted) setStage("complete");
    }, 1800);
    
    const timer3 = setTimeout(() => {
      if (isMounted) setShouldExit(true);
    }, 2800);
    
    const timer4 = setTimeout(() => {
      if (isMounted) onComplete();
    }, 3000);

    return () => {
      isMounted = false;
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  return (
    <div className={`fixed inset-0 z-50 bg-gradient-to-br from-[#1E88E5] via-[#1976D2] to-[#2E7D32] flex items-center justify-center overflow-hidden transition-opacity duration-300 ${shouldExit ? 'opacity-0' : 'opacity-100'}`}>
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl" style={{ animation: 'float 3s ease-in-out infinite' }}></div>
        <div className="absolute top-40 right-16 w-48 h-48 bg-white/5 rounded-full blur-3xl" style={{ animation: 'float 3s ease-in-out infinite 1s' }}></div>
        <div className="absolute bottom-32 left-20 w-40 h-40 bg-white/5 rounded-full blur-3xl" style={{ animation: 'float 3s ease-in-out infinite 2s' }}></div>
      </div>

      {/* Main Logo Animation */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Container */}
        <div className="relative">
          <div className={`w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-premium-lg transition-all duration-700 overflow-hidden ${
            stage === "complete" ? "scale-110" : "scale-100"
          }`}>
            <div className="relative w-32 h-32">
              {/* App Icon (Initial) */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                stage === "logo" ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 rotate-45"
              }`}>
                <img src={appIcon} alt="Mudra Rakshak" className="w-full h-full object-cover rounded-full" />
              </div>
              
              {/* Checkmark Icon (Final) */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                stage === "complete" ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 -rotate-45"
              }`}>
                <CheckCircle2 className="w-20 h-20 text-[#2E7D32]" strokeWidth={2.5} />
              </div>
              
              {/* Morphing State (Middle) */}
              {stage === "morph" && (
                <div className="absolute inset-0 flex items-center justify-center animate-pulse">
                  <img src={appIcon} alt="Mudra Rakshak" className="w-full h-full object-cover rounded-full opacity-50" />
                </div>
              )}
            </div>
          </div>

          {/* Pulse Rings */}
          {stage === "complete" && (
            <>
              <div className="absolute inset-0 w-40 h-40 bg-white/20 rounded-full animate-ping" style={{ animationDuration: '1.5s' }}></div>
            </>
          )}
        </div>

        {/* App Name */}
        <div className={`mt-8 text-center transition-all duration-700 ${
          stage === "complete" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}>
          <h1 className="text-white text-3xl mb-2">Mudra Rakshak</h1>
          {/* Tricolor underline */}
          <div className="flex justify-center mb-3">
            <div className="w-32 h-1 rounded-full overflow-hidden flex">
              <div className="flex-1 bg-orange-500"></div>
              <div className="flex-1 bg-white"></div>
              <div className="flex-1 bg-green-600"></div>
            </div>
          </div>
          <p className="text-white/80 text-sm">Government Loan Utilization System</p>
        </div>
      </div>

      {/* Bottom Badge */}
      <div className={`absolute bottom-12 left-0 right-0 flex justify-center transition-all duration-700 ${
        stage === "complete" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}>
        <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
          <p className="text-white/90 text-xs flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Secure & Trusted
          </p>
        </div>
      </div>
    </div>
  );
}
