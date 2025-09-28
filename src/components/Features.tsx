import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Package, Zap, Calculator, Search, Play } from "lucide-react";


const features = [
  {
    icon: Package,
    title: "Component Library",
    description: "Extensive collection of professional-grade components and templates for rapid development.",
    image: "https://caddcentre.com/blog/wp-content/uploads/2025/04/3d-image-of-interior-design.jpg",
    color: "primary"
  },
  {
    icon: Brain,
    title: "Smart Workflow",
    description: "Intelligent design tools that streamline your workflow and boost productivity.",
    image: "https://images.ansys.com/is/image/ansys/2020-10-3d-design-business-value?$highlightblockwithimagethumbnail-xsmall$",
    color: "accent"
  },
  {
    icon: Zap,
    title: "Live Testing",
    description: "Validate your designs instantly with integrated testing and validation tools.",
    image: "https://pg-p.ctme.caltech.edu/wp-content/uploads/sites/4/2024/04/Software-Testing-Tools.jpg",
    color: "primary"
  }
];

const workflowFeatures = [
  {
    icon: Calculator,
    title: "Analytics Dashboard",
    description: "Comprehensive project insights with detailed performance metrics and reports."
  },
  {
    icon: Search,
    title: "Smart Search",
    description: "Quickly find components, tools, and resources with intelligent search capabilities."
  },
  {
    icon: Brain,
    title: "Workflow Optimization",
    description: "Streamlined processes and intelligent suggestions for enhanced productivity."
  }
];

export const Features = () => {
  return (
    <section className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Section Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Everything You Need
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive tools for modern engineering design and electronic circuit development
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className={`group relative overflow-hidden bg-gradient-card border-primary/20 hover:border-primary/50 transition-all duration-500 hover:scale-105 slide-up stagger-${index + 1}`}
            >
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
              
              <div className="relative p-6">
                <div className="mb-4 overflow-hidden rounded-lg">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className={`inline-flex p-3 rounded-full mb-4 bg-${feature.color}/10 group-hover:bg-${feature.color}/20 transition-colors duration-300`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}`} />
                </div>
                
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {feature.description}
                </p>
                
                <Button variant="circuit" className="w-full group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  Explore <Play className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Workflow Features Section */}
        <div className="bg-card/30 backdrop-blur-sm rounded-2xl border border-primary/20 p-8 md:p-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-6">
              <Brain className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-primary">Smart Workflow</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Intelligent tools designed to enhance your design process and boost productivity
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {workflowFeatures.map((feature, index) => (
              <div 
                key={feature.title}
                className={`text-center p-6 rounded-xl bg-secondary/50 hover:bg-secondary/80 transition-all duration-300 hover:scale-105 slide-up stagger-${index + 1}`}
              >
                <div className="inline-flex p-3 rounded-full bg-accent/10 mb-4">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="text-lg font-semibold mb-3">{feature.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};