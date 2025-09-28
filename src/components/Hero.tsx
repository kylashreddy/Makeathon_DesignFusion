import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Cpu, Layers3 } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/3d-electronics-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" /> {/* dark overlay */}
      </div>

      {/* Circuit Animation Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="circuit-grid">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i}
              className={`circuit-line absolute h-0.5 bg-primary/20 stagger-${(i % 4) + 1}`}
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${50 + Math.random() * 200}px`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}
        </div>
      </div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-10 float-animation opacity-30 hover:scale-110 transition-transform">
        <Cpu className="w-12 h-12 text-primary" />
      </div>
      <div className="absolute top-40 right-20 float-animation opacity-30 hover:scale-110 transition-transform" style={{animationDelay: '2s'}}>
        <Layers3 className="w-16 h-16 text-accent" />
      </div>
      <div className="absolute bottom-32 left-20 float-animation opacity-30 hover:scale-110 transition-transform" style={{animationDelay: '4s'}}>
        <Zap className="w-10 h-10 text-primary" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="slide-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent leading-tight">
            Design. Simulate. Create.
          </h1>
        </div>
        
        <div className="slide-up stagger-1">
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            The ultimate platform for 3D design and electronic circuits. 
            Build, test, and optimize your projects with AI-powered assistance.
          </p>
        </div>

        <div className="slide-up stagger-2">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              Start Creating
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="circuit" size="lg" className="text-lg px-8 py-4">
              Explore Features
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
