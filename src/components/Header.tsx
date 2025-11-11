import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import SignUpDialog from "./SignUpDialog";

const Header = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"signup" | "signin">("signup");

  const handleSignIn = () => {
    setDialogMode("signin");
    setDialogOpen(true);
  };

  const handleGetStarted = () => {
    setDialogMode("signup");
    setDialogOpen(true);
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
              <Button variant="ghost" size="sm" onClick={handleSignIn}>
                Sign In
              </Button>
              <Button variant="hero" size="sm" onClick={handleGetStarted}>
                Get Started
              </Button>
            </div>
          </div>
        </nav>
      </header>

      <SignUpDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
      />
    </>
  );
};

export default Header;
