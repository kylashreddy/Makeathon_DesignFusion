import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CustomCursor } from "@/components/CustomCursor";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">About Design Fusion</h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            Our idea is to unify 3D mechanical design and electronic circuit simulation into a single, AI‑powered workspace.
            Rapidly prototype, iterate, and validate ideas—from concept to functional models—without switching tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Platform Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video w-full overflow-hidden rounded-md border">
                <video
                  className="h-full w-full"
                  controls
                  playsInline
                  preload="metadata"
                  src="/AI_powered_D_design.mp4"
                />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                This demo showcases AI‑assisted workflows for parametric 3D modeling, circuit co‑simulation, and rapid verification.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What makes it different?</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-foreground/90">
                <li>AI suggestions for geometry, materials, components, and circuit topologies.</li>
                <li>Unified scene where mechanical constraints and electrical behavior co‑evolve.</li>
                <li>Realtime simulation feedback to reduce design loops and rework.</li>
                <li>Collaboration tools for sharing, review, and versioned experimentation.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;


