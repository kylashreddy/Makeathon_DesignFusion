import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Rocket } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-primary relative overflow-hidden">
      {/* Removed embedded navbar to avoid visual merging with the global navbar */}

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(45deg, transparent 40%, hsl(var(--primary-foreground)) 50%, transparent 60%)`,
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 float-animation opacity-20">
        <Sparkles className="w-8 h-8 text-primary-foreground" />
      </div>
      <div
        className="absolute bottom-20 right-20 float-animation opacity-20"
        style={{ animationDelay: "2s" }}
      >
        <Rocket className="w-12 h-12 text-primary-foreground" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
        <div className="slide-up">
          <h2 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Ready to Transform Your Design Process?
          </h2>
        </div>

        <div className="slide-up stagger-1">
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-12 leading-relaxed">
            Join thousands of engineers and designers who are already creating
            amazing projects with our platform
          </p>
        </div>

        <div className="slide-up stagger-2">
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button
              variant="secondary"
              size="lg"
              className="text-lg px-12 py-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Start Creating Now
              <ArrowRight className="ml-3 w-5 h-5" />
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="secondary"
                  size="lg"
                  className="text-lg px-12 py-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:scale-105 transition-all duration-300 shadow-xl"
                >
                  Watch Demo
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl">
                <DialogHeader>
                  <DialogTitle>Platform Demo</DialogTitle>
                </DialogHeader>
                <div className="relative w-full">
                  <div className="aspect-video w-full overflow-hidden rounded-md border">
                    <video
                      className="h-full w-full"
                      controls
                      playsInline
                      preload="metadata"
                      src="/AI_Powered_D_Design_and_Circuit_Platform.mp4"
                    />
                  </div>
                  <p className="mt-3 text-xs text-primary-foreground/80">
                    If the video doesn’t load, ensure the file exists at <code>/AI_Powered_D_Design_and_Circuit_Platform.mp4</code>.
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="slide-up stagger-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-primary-foreground/80">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">10K+</div>
              <div className="text-sm">Projects Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">500+</div>
              <div className="text-sm">Component Library</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground mb-2">99.9%</div>
              <div className="text-sm">Simulation Accuracy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
