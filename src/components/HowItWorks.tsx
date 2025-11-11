import { Card } from "@/components/ui/card";
import { PenTool, FolderTree, Rocket } from "lucide-react";

const steps = [
  {
    icon: PenTool,
    step: "01",
    title: "Capture Your Ideas",
    description: "Write, sketch, or voice record your thoughts instantly. No friction, just pure creativity.",
  },
  {
    icon: FolderTree,
    step: "02",
    title: "Organize Effortlessly",
    description: "Use tags, folders, and smart categories to keep everything in its place automatically.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Access Anywhere",
    description: "Your notes sync seamlessly across all devices. Work from anywhere, anytime.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Simple Process,
            <span className="text-primary"> Powerful Results</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes and transform the way you take notes forever.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
              <Card className="relative p-8 text-center hover:shadow-soft transition-all duration-300 bg-card border-border">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                  <step.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="absolute top-6 right-6 text-5xl font-bold text-muted/10">
                  {step.step}
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-card-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
