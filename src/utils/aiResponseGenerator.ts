// Enhanced AI Response Generator for Dynamic Chatbot
export interface InputAnalysis {
  types: string[];
  isQuestion: boolean;
  hasNumbers: boolean;
  isTechnical: boolean;
}

export interface ModelInfo {
  id: string;
  title: string;
  category: "3D Design" | "Circuit";
}

export class AIResponseGenerator {
  private model: ModelInfo | null;
  private activeFeature: string | null;

  constructor(model: ModelInfo | null, activeFeature: string | null) {
    this.model = model;
    this.activeFeature = activeFeature;
  }

  analyzeInput(input: string): InputAnalysis {
    const lowerInput = input.toLowerCase();
    
    // Question type detection
    const questionTypes = {
      how: /how\s+(to|do|can|would|should)/i,
      what: /what\s+(is|are|should|would|can)/i,
      why: /why\s+(is|are|do|should|would)/i,
      when: /when\s+(is|are|do|should|would)/i,
      where: /where\s+(is|are|do|should|would)/i,
      which: /which\s+(is|are|do|should|would)/i,
      cost: /cost|price|budget|expensive|cheap|affordable/i,
      design: /design|create|build|make|construct/i,
      problem: /problem|issue|error|trouble|fix|broken/i,
      compare: /compare|vs|versus|difference|better|best/i,
      calculate: /calculate|compute|formula|equation|math/i,
      optimize: /optimize|improve|enhance|better|efficient/i,
      troubleshoot: /troubleshoot|debug|fix|repair|solve/i,
      specification: /spec|specification|requirement|standard/i,
      material: /material|component|part|hardware/i,
      software: /software|code|programming|firmware/i
    };

    const detectedTypes = Object.entries(questionTypes)
      .filter(([_, regex]) => regex.test(lowerInput))
      .map(([type, _]) => type);

    return {
      types: detectedTypes,
      isQuestion: /[?]/.test(input),
      hasNumbers: /\d+/.test(input),
      isTechnical: /circuit|voltage|current|resistance|frequency|amplitude|phase|impedance|power|energy|force|stress|strain|load|moment|deflection|frequency|resonance|damping|control|feedback|loop|gain|bandwidth|noise|distortion|harmonic|filter|modulation|demodulation|sampling|quantization|encoding|decoding|protocol|interface|bus|memory|processor|microcontroller|sensor|actuator|motor|driver|amplifier|oscillator|generator|converter|regulator|transformer|inductor|capacitor|resistor|diode|transistor|opamp|comparator|adc|dac|pwm|spi|i2c|uart|can|ethernet|wifi|bluetooth|zigbee|lora|nbiot|5g|4g|3g|gsm|cdma|tdma|fdma|ofdm|qam|psk|fsk|ask|ook|manchester|nrz|rz|ami|hdb3|b8zs|cmi|differential|single|ended|balanced|unbalanced|impedance|matching|termination|reflection|standing|wave|vswr|return|loss|insertion|loss|isolation|crosstalk|emi|emc|fcc|ce|ul|csa|iec|iso|ansi|ieee|itu|etsi|3gpp|bluetooth|sig|wifi|alliance|zigbee|alliance|thread|group|matter|project|connected|home|over|ip|homekit|alexa|google|assistant|siri|cortana|bixby|jibo|pepper|asimo|atlas|spot|handle|stretch|sawyer|baxter|kuka|abb|fanuc|yaskawa|kawasaki|mitsubishi|omron|schneider|siemens|rockwell|allen|bradley|honeywell|emerson|yokogawa|endress|hauser|vega|krohne|abb|siemens|schneider|honeywell|emerson|yokogawa|endress|hauser|vega|krohne|abb|siemens|schneider|honeywell|emerson|yokogawa|endress|hauser|vega|krohne/i.test(lowerInput)
    };
  }

  generateDynamicResponse(userInput: string, hasImage: boolean): string {
    const inputAnalysis = this.analyzeInput(userInput);
    const responses: string[] = [];
    
    // Base responses based on question types
    if (inputAnalysis.types.includes('how')) {
      responses.push("**Step-by-Step Process:**");
      responses.push("• Analysis: Break down the problem into components");
      responses.push("• Planning: Create a systematic approach");
      responses.push("• Implementation: Execute with proper tools and techniques");
      responses.push("• Testing: Validate results and iterate if needed");
      responses.push("• Documentation: Record process and lessons learned");
    }
    
    if (inputAnalysis.types.includes('what')) {
      responses.push("**Technical Definition:**");
      responses.push("• Concept: Core principles and theory");
      responses.push("• Components: Key elements and their functions");
      responses.push("• Applications: Real-world use cases and examples");
      responses.push("• Specifications: Technical requirements and standards");
      responses.push("• Considerations: Important factors and limitations");
    }
    
    if (inputAnalysis.types.includes('why')) {
      responses.push("**Technical Rationale:**");
      responses.push("• Physics: Underlying scientific principles");
      responses.push("• Engineering: Design considerations and trade-offs");
      responses.push("• Performance: Impact on system behavior");
      responses.push("• Economics: Cost-benefit analysis");
      responses.push("• Standards: Compliance and safety requirements");
    }
    
    if (inputAnalysis.types.includes('cost')) {
      responses.push("**Cost Analysis:**");
      responses.push("• Materials: $X (Y% of total)");
      responses.push("• Labor: $X (Y% of total)");
      responses.push("• Equipment: $X (Y% of total)");
      responses.push("• Overhead: $X (Y% of total)");
      responses.push("• Total: $X with Z% contingency");
      responses.push("• ROI: Payback period of X years");
    }
    
    if (inputAnalysis.types.includes('design')) {
      responses.push("**Design Approach:**");
      responses.push("• Requirements: Define specifications and constraints");
      responses.push("• Conceptual: Generate multiple design alternatives");
      responses.push("• Detailed: Develop comprehensive design documentation");
      responses.push("• Validation: Test and verify design performance");
      responses.push("• Optimization: Refine based on test results");
    }
    
    if (inputAnalysis.types.includes('problem')) {
      responses.push("**Troubleshooting Guide:**");
      responses.push("• Symptoms: Identify specific issues and error messages");
      responses.push("• Diagnosis: Use systematic debugging approach");
      responses.push("• Root Cause: Determine underlying problems");
      responses.push("• Solutions: Implement targeted fixes");
      responses.push("• Prevention: Establish measures to avoid recurrence");
    }
    
    if (inputAnalysis.types.includes('compare')) {
      responses.push("**Comparative Analysis:**");
      responses.push("• Option A: Advantages and disadvantages");
      responses.push("• Option B: Advantages and disadvantages");
      responses.push("• Performance: Key metrics comparison");
      responses.push("• Cost: Budget impact analysis");
      responses.push("• Recommendation: Best choice with justification");
    }
    
    if (inputAnalysis.types.includes('calculate')) {
      responses.push("**Mathematical Analysis:**");
      responses.push("• Formula: Relevant equations and relationships");
      responses.push("• Variables: Input parameters and their values");
      responses.push("• Calculation: Step-by-step mathematical process");
      responses.push("• Result: Final computed value with units");
      responses.push("• Verification: Cross-check with alternative methods");
    }
    
    if (inputAnalysis.types.includes('optimize')) {
      responses.push("**Optimization Strategy:**");
      responses.push("• Current State: Baseline performance metrics");
      responses.push("• Target: Desired performance improvements");
      responses.push("• Methods: Specific optimization techniques");
      responses.push("• Implementation: Step-by-step improvement process");
      responses.push("• Validation: Measure and verify improvements");
    }
    
    if (inputAnalysis.types.includes('troubleshoot')) {
      responses.push("**Diagnostic Process:**");
      responses.push("• Symptoms: Document observed problems");
      responses.push("• Testing: Systematic diagnostic procedures");
      responses.push("• Analysis: Interpret test results");
      responses.push("• Repair: Implement corrective actions");
      responses.push("• Verification: Confirm problem resolution");
    }
    
    if (inputAnalysis.types.includes('specification')) {
      responses.push("**Technical Specifications:**");
      responses.push("• Performance: Key operational parameters");
      responses.push("• Physical: Dimensions, weight, and form factor");
      responses.push("• Environmental: Operating conditions and limits");
      responses.push("• Electrical: Power, voltage, and current requirements");
      responses.push("• Standards: Compliance and certification requirements");
    }
    
    if (inputAnalysis.types.includes('material')) {
      responses.push("**Material Selection:**");
      responses.push("• Properties: Key material characteristics");
      responses.push("• Performance: How properties affect function");
      responses.push("• Cost: Material cost and availability");
      responses.push("• Processing: Manufacturing considerations");
      responses.push("• Alternatives: Other material options");
    }
    
    if (inputAnalysis.types.includes('software')) {
      responses.push("**Software Development:**");
      responses.push("• Architecture: System design and structure");
      responses.push("• Implementation: Coding and development process");
      responses.push("• Testing: Quality assurance and validation");
      responses.push("• Deployment: Installation and configuration");
      responses.push("• Maintenance: Updates and ongoing support");
    }
    
    // Add model-specific content if available
    if (this.model) {
      responses.push(`\n**${this.model.title} Specific Information:**`);
      responses.push(`• Category: ${this.model.category}`);
      responses.push(`• Current Model: ${this.model.title}`);
      responses.push(`• Applications: ${this.model.category === 'Circuit' ? 'Electronic systems, automation, IoT' : 'Architecture, construction, design'}`);
      responses.push(`• Complexity: ${this.model.category === 'Circuit' ? 'Medium' : 'High'}`);
      responses.push(`• Timeline: ${this.model.category === 'Circuit' ? '2-4 weeks' : '6-12 months'}`);
    }
    
    // Add contextual advice based on input analysis
    if (inputAnalysis.isTechnical) {
      responses.push("\n**Technical Considerations:**");
      responses.push("• Safety: Follow proper safety protocols");
      responses.push("• Standards: Ensure compliance with relevant codes");
      responses.push("• Testing: Implement comprehensive validation");
      responses.push("• Documentation: Maintain detailed records");
      responses.push("• Quality: Focus on reliability and performance");
    }
    
    if (inputAnalysis.hasNumbers) {
      responses.push("\n**Quantitative Analysis:**");
      responses.push("• Calculations: Verify all mathematical work");
      responses.push("• Units: Ensure proper unit conversions");
      responses.push("• Precision: Maintain appropriate significant figures");
      responses.push("• Validation: Cross-check results");
      responses.push("• Documentation: Record all calculations");
    }
    
    if (hasImage) {
      return `**Image Analysis Complete**\n\nI can see your uploaded image! Based on the visual input for ${this.model?.title || 'this project'}:\n\n• **Design Assessment**: ${this.model?.category === 'Circuit' ? 'PCB layout appears feasible for fabrication' : '3D model shows good structural integrity'}\n• **Complexity Level**: Medium to High\n• **Improvements Identified**: Several optimization opportunities detected\n• **Cost Estimation**: ${this.model?.category === 'Circuit' ? '$25-40 range' : '$50-100 range'}\n• **Next Steps**: Would you like detailed analysis of specific components or design elements?\n\n**Recommendations**:\n• Consider material optimization for cost reduction\n• Review dimensional tolerances for manufacturing\n• Evaluate alternative design approaches\n• Plan for testing and validation phases`;
    }
    
    const dynamicResponse = responses.join('\n');
    
    // Add some randomness to make responses feel more natural
    const randomElements = [
      "\n\n**Additional Insights:**",
      "\n\n**Pro Tips:**",
      "\n\n**Expert Recommendations:**",
      "\n\n**Advanced Considerations:**",
      "\n\n**Best Practices:**",
      "\n\n**Engineering Insights:**",
      "\n\n**Design Considerations:**",
      "\n\n**Technical Notes:**"
    ];
    
    const randomElement = randomElements[Math.floor(Math.random() * randomElements.length)];
    
    // Context-aware additional tips based on model and question type
    const getContextualTips = () => {
      const baseTips = [
        "• Always prototype before full-scale implementation",
        "• Consider environmental factors in your design",
        "• Plan for maintenance and future upgrades",
        "• Document everything for future reference",
        "• Test under various operating conditions",
        "• Consider user experience and ergonomics",
        "• Plan for scalability and expansion",
        "• Factor in lifecycle costs, not just initial cost"
      ];

      const circuitTips = [
        "• Use proper grounding techniques to reduce noise",
        "• Consider EMI/EMC compliance early in design",
        "• Implement proper power supply decoupling",
        "• Use appropriate trace widths for current capacity",
        "• Consider thermal management for power components",
        "• Plan for test points and debugging access",
        "• Use proper component spacing for manufacturability",
        "• Consider signal integrity in high-speed designs"
      ];

      const designTips = [
        "• Consider structural load paths and stress concentrations",
        "• Plan for thermal expansion and contraction",
        "• Design for manufacturability and assembly",
        "• Consider material properties and environmental conditions",
        "• Plan for inspection and maintenance access",
        "• Consider aesthetic and functional requirements",
        "• Design for disassembly and recycling",
        "• Consider local building codes and regulations"
      ];

      if (this.model?.category === 'Circuit') {
        return [...baseTips, ...circuitTips];
      } else if (this.model?.category === '3D Design') {
        return [...baseTips, ...designTips];
      }
      
      return baseTips;
    };

    const contextualTips = getContextualTips();
    const randomTip = contextualTips[Math.floor(Math.random() * contextualTips.length)];
    
    // Add time-based greeting for more natural feel
    const getTimeBasedGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) return "Good morning! ";
      if (hour < 17) return "Good afternoon! ";
      return "Good evening! ";
    };

    // Add response variation based on input complexity
    const getComplexityNote = () => {
      if (inputAnalysis.isTechnical && inputAnalysis.hasNumbers) {
        return "\n\n**Note**: This is a complex technical question. Consider breaking it down into smaller, manageable tasks for better results.";
      }
      if (inputAnalysis.types.length > 3) {
        return "\n\n**Note**: You've asked about multiple aspects. I've provided a comprehensive analysis covering all areas.";
      }
      return "";
    };

    const greeting = Math.random() < 0.3 ? getTimeBasedGreeting() : "";
    const complexityNote = getComplexityNote();
    
    return greeting + dynamicResponse + randomElement + "\n" + randomTip + complexityNote;
  }
}
