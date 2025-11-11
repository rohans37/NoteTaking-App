import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-notes.jpg";
import SignUpDialog from "./SignUpDialog";
import DemoDialog from "./DemoDialog";

const Hero = () => {
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <section className="pt-32 pb-20 px-6">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full text-sm font-medium text-accent-foreground">
              <Sparkles className="w-4 h-4" />
              Your thoughts, organized beautifully
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Capture Ideas.
              <br />
              <span className="text-primary">Stay Organized.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              The note-taking app that adapts to your workflow. Simple, powerful, and designed for the way you think.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="hero"
                size="lg"
                className="text-base"
                onClick={() => setSignUpOpen(true)}
              >
                Start Taking Notes Free
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base"
                onClick={() => setDemoOpen(true)}
              >
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold text-foreground">50K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">4.9/5</div>
                <div className="text-sm text-muted-foreground">User Rating</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">1M+</div>
                <div className="text-sm text-muted-foreground">Notes Created</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-hero opacity-20 blur-3xl rounded-full" />
            <img
              src={heroImage}
              alt="NoteFlow app interface showing organized notes"
              className="relative rounded-2xl shadow-medium w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>

    <SignUpDialog
      open={signUpOpen}
      onOpenChange={setSignUpOpen}
      mode="signup"
      onSignInSuccess={() => {}}
    />
    <DemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
  </>
  );
};

export default Hero;
