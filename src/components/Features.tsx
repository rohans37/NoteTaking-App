import { Card } from "@/components/ui/card";
import { Zap, Lock, Share2, Search, Palette, Cloud } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Instant sync across all your devices. Your notes are always up-to-date, wherever you are.",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    description: "End-to-end encryption keeps your thoughts safe. Only you can access your notes.",
  },
  {
    icon: Share2,
    title: "Easy Collaboration",
    description: "Share notes and collaborate in real-time with your team, friends, or family.",
  },
  {
    icon: Search,
    title: "Powerful Search",
    description: "Find anything instantly with intelligent search that understands your content.",
  },
  {
    icon: Palette,
    title: "Rich Formatting",
    description: "Express yourself with markdown, code blocks, tables, and beautiful templates.",
  },
  {
    icon: Cloud,
    title: "Cloud Backup",
    description: "Never lose a note. Automatic cloud backup ensures your ideas are always safe.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 px-6 bg-gradient-feature">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to
            <span className="text-primary"> Stay Organized</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help you capture, organize, and share your ideas effortlessly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-medium transition-all duration-300 border-border bg-card"
            >
              <div className="bg-accent rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
