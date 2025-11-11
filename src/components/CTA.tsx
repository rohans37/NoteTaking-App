import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import SignUpDialog from "./SignUpDialog";
import DemoDialog from "./DemoDialog";

const CTA = () => {
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <section id="cta" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-90" />
          <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Organize Your Thoughts?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Join thousands of users who have transformed their note-taking experience with NoteFlow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-background text-foreground hover:bg-background/90 shadow-medium text-base"
                onClick={() => setSignUpOpen(true)}
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 text-base"
                onClick={() => setDemoOpen(true)}
              >
                Schedule Demo
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/70 mt-6">
              No credit card required • Free for 14 days • Cancel anytime
            </p>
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

export default CTA;
