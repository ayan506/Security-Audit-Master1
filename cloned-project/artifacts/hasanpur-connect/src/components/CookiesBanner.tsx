import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

export default function CookiesBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("cookiesAccepted")) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setVisible(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 md:bottom-4 md:left-4 md:right-auto md:max-w-sm animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-background border rounded-2xl shadow-lg p-4 flex items-start gap-3">
        <Cookie className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-sm leading-relaxed text-muted-foreground">
            We use cookies to improve your experience, analyze traffic, and help local businesses grow. 🍪
          </p>
          <Button size="sm" className="mt-3 w-full" onClick={handleAccept}>
            I Understand
          </Button>
        </div>
      </div>
    </div>
  );
}
