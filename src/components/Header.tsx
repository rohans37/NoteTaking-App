import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { FileText, LogOut } from "lucide-react";
import SignUpDialog from "./SignUpDialog";

const Header = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"signup" | "signin">("signup");
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) {
      setUserEmail(storedEmail);
    }
  }, []);

  const handleSignIn = () => {
    setDialogMode("signin");
    setDialogOpen(true);
  };

  const handleGetStarted = () => {
    setDialogMode("signup");
    setDialogOpen(true);
  };

  const handleSignInSuccess = (email: string) => {
    setUserEmail(email);
    localStorage.setItem("userEmail", email);
  };

  const handleLogout = () => {
    setUserEmail(null);
    localStorage.removeItem("userEmail");
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a href="#" className="flex items-center gap-2">
              <div className="bg-primary rounded-lg p-2">
                <FileText className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">NoteFlow</span>
            </a>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-foreground hover:text-primary transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors">
                How it Works
              </a>
              <a href="#cta" className="text-foreground hover:text-primary transition-colors">
                Get Started
              </a>
            </div>

            <div className="flex items-center gap-3">
              {userEmail ? (
                <>
                  <span className="text-sm text-foreground">{userEmail}</span>
                  <Button variant="ghost" size="sm" onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="sm" onClick={handleSignIn}>
                    Sign In
                  </Button>
                  <Button variant="hero" size="sm" onClick={handleGetStarted}>
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>

      <SignUpDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
        onSignInSuccess={handleSignInSuccess}
      />
    </>
  );
};

export default Header;
