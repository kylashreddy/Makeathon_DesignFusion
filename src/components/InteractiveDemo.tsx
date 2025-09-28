import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Layers3, Cpu, Play, RotateCcw, Zap } from "lucide-react";

export const InteractiveDemo = () => {
  const [activeDemo, setActiveDemo] = useState("3d");
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 3000);
  };

  return (
    <section className="py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            See It In Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the power of integrated 3D design and circuit simulation
          </p>
        </div>

        <Tabs value={activeDemo} onValueChange={setActiveDemo} className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-12 bg-card">
            <TabsTrigger value="3d" className="flex items-center gap-2">
              <Layers3 className="w-4 h-4" />
              3D Design
            </TabsTrigger>
            <TabsTrigger value="circuit" className="flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              Circuit Design
            </TabsTrigger>
          </TabsList>

          <TabsContent value="3d" className="space-y-8">
            <Card className="bg-gradient-card border-primary/20 p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-primary">3D Design Workspace</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Create complex 3D models with our intuitive design tools. Access extensive 
                    component libraries and get intelligent design suggestions.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span>Drag & drop components</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span>Live 3D preview</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span>Material optimization</span>
                    </div>
                  </div>

                  <Button 
                    variant="hero" 
                    className="mt-6"
                    onClick={handleSimulation}
                    disabled={isSimulating}
                  >
                    {isSimulating ? (
                      <>
                        <RotateCcw className="mr-2 w-4 h-4 animate-spin" />
                        Simulating...
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 w-4 h-4" />
                        Run Simulation
                      </>
                    )}
                  </Button>
                </div>

                <div className="relative">
                  <div className="aspect-video bg-secondary/20 rounded-lg border border-primary/20 relative overflow-hidden">
                    {/* 3D Viewport Mockup */}
                    <div className="absolute inset-4 bg-gradient-card rounded border border-primary/30">
                      <div className="p-4 border-b border-primary/20">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full" />
                          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                          <div className="w-3 h-3 bg-green-500 rounded-full" />
                        </div>
                      </div>
                      
                      <div className="relative h-full flex items-center justify-center">
                        <div className={`w-24 h-24 bg-gradient-primary rounded-lg transition-all duration-1000 ${
                          isSimulating ? 'animate-spin scale-110' : 'float-animation'
                        }`}>
                          <div className="w-full h-full bg-accent/20 rounded-lg border-2 border-accent/50" />
                        </div>
                        
                        {isSimulating && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-accent font-mono text-xs bg-background/80 px-2 py-1 rounded">
                              Analyzing geometry...
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="circuit" className="space-y-8">
            <Card className="bg-gradient-card border-primary/20 p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-accent">Circuit Design</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Design and test electronic circuits with live feedback. Get intelligent 
                    optimization suggestions and comprehensive analysis tools.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span>Live circuit analysis</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span>Component optimization</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span>Performance metrics</span>
                    </div>
                  </div>

                  <Button 
                    variant="accent" 
                    className="mt-6"
                    onClick={handleSimulation}
                    disabled={isSimulating}
                  >
                    {isSimulating ? (
                      <>
                        <Zap className="mr-2 w-4 h-4 animate-pulse" />
                        Running...
                      </>
                    ) : (
                      <>
                        <Cpu className="mr-2 w-4 h-4" />
                        Test Circuit
                      </>
                    )}
                  </Button>
                </div>

                <div className="relative">
                  <div className="aspect-video bg-secondary/20 rounded-lg border border-accent/20 relative overflow-hidden">
                    {/* Circuit Editor Mockup */}
                    <div className="absolute inset-4 bg-gradient-card rounded border border-accent/30">
                      <div className="p-4 border-b border-accent/20">
                        <div className="flex justify-between items-center">
                          <div className="flex gap-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full" />
                            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                            <div className="w-3 h-3 bg-green-500 rounded-full" />
                          </div>
                          <div className="text-xs text-accent">Circuit Editor</div>
                        </div>
                      </div>
                      
                      <div className="relative h-full p-4">
                        {/* Circuit Nodes */}
                        <div className="grid grid-cols-3 gap-4 h-full">
                          {Array.from({ length: 6 }).map((_, i) => (
                            <div 
                              key={i}
                              className={`w-8 h-8 rounded border-2 transition-all duration-500 ${
                                isSimulating 
                                  ? 'border-accent bg-accent/20 glow-pulse' 
                                  : 'border-accent/30 bg-accent/10'
                              }`}
                              style={{ animationDelay: `${i * 0.2}s` }}
                            />
                          ))}
                        </div>
                        
                        {/* Circuit Lines */}
                        <div className="absolute inset-4">
                          <div className={`circuit-line h-0.5 bg-accent/50 ${isSimulating ? 'animate-pulse' : ''}`} 
                               style={{ top: '25%', left: '10%', width: '80%' }} />
                          <div className={`circuit-line h-0.5 bg-accent/50 ${isSimulating ? 'animate-pulse' : ''}`} 
                               style={{ top: '75%', left: '10%', width: '80%', animationDelay: '0.5s' }} />
                        </div>

                        {isSimulating && (
                          <div className="absolute bottom-4 right-4">
                            <div className="text-accent font-mono text-xs bg-background/80 px-2 py-1 rounded">
                              Voltage: 5.2V
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};