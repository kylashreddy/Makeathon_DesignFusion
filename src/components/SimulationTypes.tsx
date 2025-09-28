import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Wrench, Thermometer } from "lucide-react";

type SimulationType = {
  id: "circuit" | "mechanical" | "thermal";
  title: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  duration: string;
  description: string;
  color: string; // tailwind gradient stops, e.g. 'from-yellow-500 to-orange-500'
};

const simulationTypes: SimulationType[] = [
  {
    id: "circuit",
    title: "Circuit Dynamics",
    icon: Zap,
    duration: "2–5 min",
    description:
      "Analyze electrical behavior, current flow, and voltage distribution across complex circuit topologies.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: "mechanical",
    title: "Mechanical Analysis",
    icon: Wrench,
    duration: "5–10 min",
    description:
      "Evaluate structural integrity, stress distribution, and mechanical performance under various loads.",
    color: "from-blue-500 to-purple-500",
  },
  {
    id: "thermal",
    title: "Thermal Simulation",
    icon: Thermometer,
    duration: "3–7 min",
    description:
      "Model heat dissipation, thermal hotspots, and temperature gradients in real-time operation.",
    color: "from-red-500 to-pink-500",
  },
];

export type SelectedSimulation = SimulationType | null;

export default function SimulationTypes({
  selectedSimulation,
  onSelectSimulation,
}: {
  selectedSimulation: SelectedSimulation;
  onSelectSimulation: (s: SimulationType) => void;
}) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="h-full flex flex-col">
      <h3 className="text-xl font-light text-foreground mb-6">
        <span className="border-b-2 border-blue-500 pb-1">Simulation Types</span>
      </h3>

      <div className="space-y-4 flex-1">
        {simulationTypes.map((type) => {
          const IconComponent = type.icon;
          const isSelected = selectedSimulation?.id === type.id;
          const isHovered = hoveredCard === type.id;

          return (
            <motion.div
              key={type.id}
              className={`relative cursor-pointer rounded-xl border p-4 transition-all duration-300 ${
                isSelected ? "border-blue-500 bg-blue-900/30" : "border-border bg-background/40"
              }`}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
                borderColor: "rgb(59, 130, 246)",
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectSimulation(type)}
              onMouseEnter={() => setHoveredCard(type.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {isHovered && !isSelected && (
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`w-full h-full bg-gradient-to-br ${type.color} opacity-100 rounded-xl`} />
                </motion.div>
              )}

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-secondary">
                    <IconComponent className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-medium">{type.title}</h4>
                    <p className="text-muted-foreground text-sm">{type.duration}</p>
                  </div>
                </div>

                {(isHovered || isSelected) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: "12px" }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-3"
                  >
                    {type.description}
                  </motion.div>
                )}

                {isSelected && (
                  <motion.div
                    className="absolute top-2 right-2 w-3 h-3 rounded-full bg-gradient-to-br from-cyan-400 to-green-400"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {selectedSimulation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-secondary/40 rounded-xl border border-border"
        >
          <h4 className="text-muted-foreground font-medium mb-2">Selected:</h4>
          <p className="text-foreground text-sm">{selectedSimulation.title}</p>
          <p className="text-muted-foreground text-xs mt-1">
            Estimated duration: {selectedSimulation.duration}
          </p>
        </motion.div>
      )}
    </div>
  );
}


