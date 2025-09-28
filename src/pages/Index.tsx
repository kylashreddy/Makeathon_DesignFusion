import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { CallToAction } from "@/components/CallToAction";
import { CustomCursor } from "@/components/CustomCursor";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Hero />
      <Features />
      <InteractiveDemo />
      <CallToAction />
    </div>
  );
};

export default Index;
