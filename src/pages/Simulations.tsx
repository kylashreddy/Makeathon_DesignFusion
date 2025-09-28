import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CustomCursor } from "@/components/CustomCursor";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Send, Lightbulb, Wallet, ListChecks, Mic, MicOff, Volume2, VolumeX, RefreshCw, Zap, Upload, Calculator, FileText, Image, Cpu, Box, Settings } from "lucide-react";
import { AIResponseGenerator } from "@/utils/aiResponseGenerator";
// Removed SimulationTypes sidebar per request

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

type ModelInfo = {
  id: string;
  title: string;
  category: "3D Design" | "Circuit";
  image: string;
};

const CATALOG: Record<string, ModelInfo> = {
  "bldg-1": { id: "bldg-1", title: "Modern Villa", category: "3D Design", image: "https://media.sketchfab.com/models/4958b4ac23eb445aaa6115278676d5df/thumbnails/a4d6498fcccf4fd882a195d0588f327b/6f8325dd78d14933b0ed6cbc4d6c8844.jpeg" },
  "bldg-2": { id: "bldg-2", title: "Office Tower", category: "3D Design", image: "https://img.cadnav.com/allimg/160322/cadnav-160322221013.jpg" },
  "bldg-3": { id: "bldg-3", title: "Eco House", category: "3D Design", image: "https://static.vecteezy.com/system/resources/previews/055/386/599/non_2x/modern-eco-friendly-house-3d-model-illustration-png.png" },
  "bldg-4": { id: "bldg-4", title: "Bridge Concept", category: "3D Design", image: "https://media.sketchfab.com/models/c8f2fd173a1b454a936174280801e8ca/thumbnails/011998ff42194a468eb77d945b661b46/84225e11e0f94d3e8f09d8e72763f6ad.jpeg" },
  "bldg-5": { id: "bldg-5", title: "Museum Pavilion", category: "3D Design", image: "https://static.designboom.com/wp-content/uploads/2015/10/VULCAN-largest-3D-printed-architectural-pavilion-BJDW-beijing-design-week-designboom-06.jpg" },
  "bldg-6": { id: "bldg-6", title: "Campus Block", category: "3D Design", image: "https://img.pikbest.com/ai/illus_our/20230427/2a68ad79b80a6a6cbfd13c627a780bdc.jpg!w700wp" },
  "ckt-1": { id: "ckt-1", title: "LED Blinker", category: "Circuit", image: "https://m.media-amazon.com/images/I/71qM8E7GyjL.jpg" },
  "ckt-2": { id: "ckt-2", title: "Amplifier", category: "Circuit", image: "https://www.edusquadz.in/cdn/shop/files/ahuja-dpa-570-mixer-amplifier-front-view.png?v=1729245011" },
  "ckt-3": { id: "ckt-3", title: "Power Supply", category: "Circuit", image: "https://shopdelta.eu/obrazki_art/moc_zasilacza_img1_d.jpg" },
  "ckt-4": { id: "ckt-4", title: "Oscillator", category: "Circuit", image: "https://www.analog.com/en/_/media/analog/en/design-center/glossary/oscillator-signal-generator.jpg?la=en&rev=8c07e2a9f1e84edca880e2c26163ad1c&sc_lang=en" },
  "ckt-5": { id: "ckt-5", title: "Sensor Board", category: "Circuit", image: "https://hackster.imgix.net/uploads/attachments/1344557/image_TJckEAM3bY.png?auto=compress%2Cformat&w=830&h=466.875&fit=min&dpr=2.625" },
  "ckt-6": { id: "ckt-6", title: "Motor Driver", category: "Circuit", image: "https://5.imimg.com/data5/SELLER/Default/2023/3/RC/SJ/IK/23669504/l298n-dc-motor-driver-500x500.jpg" },
};

type ChatMessage = { 
  id: string; 
  role: "user" | "assistant"; 
  content: string; 
  image?: { file: File; preview: string; name: string };
  feature?: string;
  timestamp: Date;
};

const Simulations = () => {
  const query = useQuery();
  const id = query.get("id");
  const [currentModelId, setCurrentModelId] = useState<string | null>(id);
  const model = (currentModelId && CATALOG[currentModelId]) || null;

  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: "welcome", 
      role: "assistant", 
      content: "Welcome to Design Fusion AI Assistant! I can help you with 3D design, electronics, circuit simulation, and cost analysis. How can I assist your project today?", 
      timestamp: new Date() 
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiModel, setAiModel] = useState<"flash" | "pro">("flash");
  const [viewerLoading, setViewerLoading] = useState<boolean>(false);
  const [viewerProgress, setViewerProgress] = useState<number>(0);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [isGenerating3D, setIsGenerating3D] = useState(false);
  const [lastRequestTime, setLastRequestTime] = useState<number>(0);
  const [canMakeRequest, setCanMakeRequest] = useState<boolean>(true);
  const [selectedImage, setSelectedImage] = useState<{ file: File; preview: string; name: string } | null>(null);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const features = [
    { id: 'modeling', icon: Box, label: '3D Modeling', color: 'bg-blue-500' },
    { id: 'circuits', icon: Cpu, label: 'Circuit Design', color: 'bg-green-500' },
    { id: 'simulation', icon: Zap, label: 'Simulation', color: 'bg-purple-500' },
    { id: 'cost', icon: Calculator, label: 'Cost Analysis', color: 'bg-orange-500' },
    { id: 'suggestions', icon: Lightbulb, label: 'AI Suggestions', color: 'bg-yellow-500' },
    { id: 'requirements', icon: FileText, label: 'Requirements', color: 'bg-red-500' }
  ];

  const glbUrl = useMemo(() => getGlbForModel(currentModelId), [currentModelId]);

  useEffect(() => {
    setViewerLoading(!!glbUrl);
    setViewerProgress(0);
  }, [glbUrl]);

  useEffect(() => {
    setSpeechSupported('speechRecognition' in window || 'webkitSpeechRecognition' in window);
  }, []);

  // Add dynamic welcome message when model is selected
  useEffect(() => {
    if (model && messages.length === 1) {
      const welcomeMessage: ChatMessage = {
        id: "welcome-model",
        role: "assistant",
        content: `Welcome to Design Fusion AI Assistant! I'm here to help you with ${model.title} (${model.category}). 

I can provide:
• Technical specifications and component recommendations
• Cost analysis and budget estimates  
• Design optimization suggestions
• Simulation results and performance analysis
• Step-by-step implementation guidance

What would you like to know about ${model.title}? Try asking about components, costs, or design considerations!`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, welcomeMessage]);
    }
  }, [model, messages.length]);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  const fallbackApiKey = "AIzaSyBSIiHcS020i_CnJSmVRsnWYxnyhh1fsF0";
  const genAI = useMemo(() => {
    console.log("=== DEBUG INFO ===");
    console.log("All env vars:", import.meta.env);
    console.log("API Key loaded:", apiKey ? "Yes" : "No");
    console.log("API Key value:", apiKey ? `${apiKey.substring(0, 10)}...` : "None");
    console.log("API Key length:", apiKey ? apiKey.length : 0);
    console.log("Using fallback:", !apiKey ? "Yes" : "No");
    console.log("==================");
    
    const keyToUse = apiKey || fallbackApiKey;
    return new GoogleGenerativeAI(keyToUse);
  }, [apiKey]);

  // Function to detect model from user input
  const detectModelFromInput = (userText: string): string | null => {
    const text = userText.toLowerCase();
    
    // Circuit models
    if (text.includes('amplifier') || text.includes('amp')) return 'ckt-2';
    if (text.includes('led') && text.includes('blink')) return 'ckt-1';
    if (text.includes('power supply') || text.includes('psu')) return 'ckt-3';
    if (text.includes('oscillator') || text.includes('osc')) return 'ckt-4';
    if (text.includes('sensor') || text.includes('board')) return 'ckt-5';
    if (text.includes('motor') && text.includes('driver')) return 'ckt-6';
    
    // 3D Design models
    if (text.includes('villa') || text.includes('house') || text.includes('residential')) return 'bldg-1';
    if (text.includes('office') || text.includes('tower') || text.includes('commercial')) return 'bldg-2';
    if (text.includes('eco') && text.includes('house')) return 'bldg-3';
    if (text.includes('bridge') || text.includes('span')) return 'bldg-4';
    if (text.includes('museum') || text.includes('pavilion')) return 'bldg-5';
    if (text.includes('campus') || text.includes('university') || text.includes('block')) return 'bldg-6';
    
    return null;
  };

  const buildPrompt = (userText: string) => {
    const modelContext = model
      ? `${model.title} (${model.category})`
      : "Available models: Amplifier, LED Blinker, Power Supply, Oscillator, Sensor Board, Motor Driver, Modern Villa, Office Tower, Eco House, Bridge Concept, Museum Pavilion, Campus Block";

    // Enhanced model-specific expertise and context
    const getModelSpecificContext = () => {
      if (!model) return "";
      
      const modelSpecifics = {
        "ckt-1": {
          expertise: "LED Blinker Circuit Design & Implementation",
          components: "LEDs (5mm, 3mm, SMD), resistors, capacitors, transistors (2N3904, BC547), timing circuits (555 timer), breadboards, PCBs",
          applications: "Indicators, decorative lighting, status displays, emergency signals, automotive lighting, IoT devices",
          considerations: "Current limiting (20mA), voltage drop (3.2V), duty cycle (50%), power consumption, heat dissipation, component tolerances",
          calculations: "Ohm's law for current limiting, RC time constants, transistor biasing, power calculations",
          troubleshooting: "LED polarity, resistor values, transistor orientation, power supply issues, timing problems"
        },
        "ckt-2": {
          expertise: "Audio Amplifier Design & Audio Engineering",
          components: "Op-amps (LM386, TL072, NE5532), transistors, resistors, capacitors, power supplies, speakers, potentiometers",
          applications: "Audio systems, public address, musical instruments, consumer electronics, car audio, professional sound",
          considerations: "Gain control, frequency response (20Hz-20kHz), distortion (THD <0.1%), thermal management, impedance matching",
          calculations: "Gain calculations, frequency response analysis, power output, efficiency, thermal calculations",
          troubleshooting: "Noise issues, distortion problems, power supply ripple, grounding, component failures"
        },
        "ckt-3": {
          expertise: "Power Supply Design & Power Electronics",
          components: "Transformers, rectifiers (diodes, bridge), regulators (LM7805, LM317), capacitors, inductors, fuses, heat sinks",
          applications: "Electronic devices, industrial equipment, renewable energy systems, medical devices, telecommunications",
          considerations: "Voltage regulation (±5%), efficiency (80-95%), ripple (<1%), protection circuits, thermal management",
          calculations: "Transformer sizing, capacitor selection, regulator heat dissipation, efficiency calculations",
          troubleshooting: "Overheating, voltage instability, ripple issues, component failures, load regulation"
        },
        "ckt-4": {
          expertise: "Oscillator Circuit Design & RF Engineering",
          components: "Crystals (32.768kHz, 10MHz), capacitors, resistors, transistors, feedback networks, LC circuits",
          applications: "Clock generation, frequency synthesis, timing circuits, RF systems, communication, precision timing",
          considerations: "Frequency stability (±50ppm), phase noise, temperature compensation, load capacitance, startup time",
          calculations: "Frequency calculations, feedback analysis, stability margins, temperature coefficients",
          troubleshooting: "Frequency drift, startup problems, amplitude variations, temperature sensitivity"
        },
        "ckt-5": {
          expertise: "Sensor Interface Design & IoT Systems",
          components: "Sensors (temperature, humidity, pressure, motion), microcontrollers (Arduino, ESP32), ADCs, signal conditioning, communication modules",
          applications: "IoT devices, monitoring systems, automation, data logging, environmental sensing, industrial control",
          considerations: "Signal accuracy (±1%), noise immunity, power efficiency, calibration, data transmission, sensor fusion",
          calculations: "ADC resolution, sampling rates, signal-to-noise ratio, power consumption, data throughput",
          troubleshooting: "Sensor drift, communication errors, power issues, calibration problems, data accuracy"
        },
        "ckt-6": {
          expertise: "Motor Control Design & Motion Control",
          components: "Motor drivers (L298N, DRV8825), microcontrollers, encoders, power transistors, protection circuits, heat sinks",
          applications: "Robotics, automation, electric vehicles, industrial machinery, CNC machines, 3D printers",
          considerations: "Speed control (PID), torque management, efficiency (85-95%), safety systems, regenerative braking",
          calculations: "Motor sizing, power requirements, heat dissipation, control loop tuning, efficiency optimization",
          troubleshooting: "Motor overheating, control instability, encoder issues, power supply problems, mechanical issues"
        },
        "bldg-1": {
          expertise: "Modern Villa Architecture & Residential Design",
          components: "Structural systems (steel, concrete, timber), materials (glass, stone, metal), HVAC, electrical, plumbing, smart home integration",
          applications: "Residential construction, luxury homes, sustainable living, vacation homes, architectural showcases",
          considerations: "Energy efficiency (LEED certification), space optimization, aesthetic appeal, functionality, maintenance, resale value",
          calculations: "Structural loads, energy consumption, material quantities, cost per square foot, ROI calculations",
          troubleshooting: "Structural issues, energy inefficiency, maintenance problems, design flaws, code compliance"
        },
        "bldg-2": {
          expertise: "Office Tower Design & Commercial Architecture",
          components: "Steel/concrete structure, elevators, HVAC systems, electrical systems, facade systems, fire safety",
          applications: "Commercial buildings, corporate headquarters, mixed-use developments, urban planning, real estate",
          considerations: "Structural integrity, energy efficiency (BREEAM), tenant comfort, maintenance, seismic resistance, accessibility",
          calculations: "Wind loads, seismic analysis, energy modeling, occupancy calculations, elevator sizing",
          troubleshooting: "Structural problems, energy waste, tenant complaints, maintenance issues, code violations"
        },
        "bldg-3": {
          expertise: "Eco-Friendly House Design & Sustainable Architecture",
          components: "Sustainable materials (bamboo, recycled steel), solar panels, rainwater harvesting, insulation, ventilation, green roofs",
          applications: "Green building, sustainable communities, environmental conservation, net-zero homes, eco-tourism",
          considerations: "Carbon footprint, energy independence, water conservation, material sourcing, lifecycle analysis",
          calculations: "Energy modeling, carbon footprint analysis, water usage, material lifecycle costs, payback periods",
          troubleshooting: "Energy inefficiency, water management, material degradation, maintenance issues, cost overruns"
        },
        "bldg-4": {
          expertise: "Bridge Engineering & Infrastructure Design",
          components: "Structural steel/concrete, foundations, bearings, expansion joints, lighting, drainage systems",
          applications: "Transportation infrastructure, pedestrian bridges, architectural landmarks, urban connectivity",
          considerations: "Load capacity (HS-20), seismic resistance, maintenance access, aesthetic design, environmental impact",
          calculations: "Load analysis, structural design, foundation design, seismic analysis, maintenance scheduling",
          troubleshooting: "Structural deterioration, maintenance issues, traffic impact, environmental damage, safety concerns"
        },
        "bldg-5": {
          expertise: "Museum Pavilion Design & Cultural Architecture",
          components: "Exhibition spaces, climate control, lighting systems, security, accessibility, specialized HVAC",
          applications: "Cultural institutions, art galleries, educational facilities, public spaces, event venues",
          considerations: "Art preservation, visitor experience, flexible layouts, environmental control, security systems",
          calculations: "Climate control loads, lighting design, visitor flow, security requirements, maintenance costs",
          troubleshooting: "Climate control issues, lighting problems, security concerns, accessibility issues, maintenance challenges"
        },
        "bldg-6": {
          expertise: "Campus Building Design & Educational Architecture",
          components: "Classrooms, laboratories, offices, common areas, infrastructure systems, technology integration",
          applications: "Educational institutions, research facilities, student housing, administration, community centers",
          considerations: "Learning environments, research requirements, student flow, technology integration, future expansion",
          calculations: "Space planning, occupancy loads, technology requirements, energy consumption, maintenance costs",
          troubleshooting: "Space utilization, technology issues, maintenance problems, accessibility concerns, expansion needs"
        }
      };

      const specific = modelSpecifics[model.id as keyof typeof modelSpecifics];
      if (specific) {
        return `
SPECIFIC EXPERTISE: ${specific.expertise}
KEY COMPONENTS: ${specific.components}
TYPICAL APPLICATIONS: ${specific.applications}
DESIGN CONSIDERATIONS: ${specific.considerations}
CALCULATIONS & ANALYSIS: ${specific.calculations}
TROUBLESHOOTING GUIDE: ${specific.troubleshooting}`;
      }
      return "";
    };

    // Enhanced prompt for comprehensive responses
    return `You are an expert AI assistant specializing in 3D design and electrical circuit engineering with deep knowledge across multiple domains.

CURRENT MODEL CONTEXT: ${modelContext}
${getModelSpecificContext()}

USER QUESTION: ${userText}

COMPREHENSIVE EXPERTISE AREAS:
• 3D Design: Architecture, CAD modeling (AutoCAD, SolidWorks, Fusion 360), structural analysis, materials science, rendering, 3D printing
• Electrical Circuits: Component selection, circuit design, PCB layout (Altium, KiCad), testing, troubleshooting, simulation (SPICE, LTSpice)
• Engineering: Cost estimation, specifications, optimization, safety standards, regulatory compliance, quality control
• Manufacturing: Production processes, material selection, cost optimization, supply chain, quality assurance
• Software: Design tools, simulation software, project management, documentation, version control

RESPONSE GUIDELINES:
• Provide comprehensive, technical, and practical answers
• Include specific component recommendations with part numbers when relevant
• Offer step-by-step implementation guidance
• Address both theoretical concepts and practical applications
• Consider cost, performance, and reliability trade-offs
• Include relevant calculations, formulas, and design equations
• Suggest alternative approaches and optimization strategies
• Address common problems and troubleshooting steps
• Consider environmental impact and sustainability
• Provide real-world examples and case studies

RESPONSE FORMAT: Use structured bullet points with clear categories:
• Analysis: Technical analysis of the problem
• Components: Specific parts and specifications
• Process: Step-by-step implementation
• Calculations: Relevant formulas and math
• Cost: Budget estimates and cost breakdown
• Challenges: Potential issues and limitations
• Solutions: Recommended approaches and alternatives
• Applications: Real-world use cases
• Specifications: Technical requirements and standards
• Troubleshooting: Common problems and fixes
• Optimization: Performance improvements and efficiency gains

Be thorough, technical, and practical. Provide actionable insights that engineers and designers can immediately implement.`;
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage({
          file: file,
          preview: e.target?.result as string,
          name: file.name
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAIResponse = (userInput: string, hasImage: boolean) => {
    // Use the new dynamic AI response generator
    const responseGenerator = new AIResponseGenerator(model, activeFeature);
    return responseGenerator.generateDynamicResponse(userInput, hasImage);
  };

  const askGemini = async (userText: string) => {
    if (!genAI) {
      console.error("Gemini AI not initialized. API key:", apiKey ? "Present" : "Missing");
      return simulateAIResponse(userText, !!selectedImage);
    }
    
    // Rate limiting: Wait at least 2 seconds between requests
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime;
    const minInterval = 2000; // 2 seconds
    
    if (timeSinceLastRequest < minInterval) {
      const waitTime = Math.ceil((minInterval - timeSinceLastRequest) / 1000);
      setCanMakeRequest(false);
      setTimeout(() => setCanMakeRequest(true), minInterval - timeSinceLastRequest);
      return `Please wait ${waitTime} second(s) before making another request to avoid rate limits.`;
    }
    
    setLastRequestTime(now);
    setCanMakeRequest(false);
    setTimeout(() => setCanMakeRequest(true), minInterval);
    
    const prompt = buildPrompt(userText);
    console.log("Using Gemini API with prompt:", prompt.substring(0, 100) + "...");
    
    // Try multiple model versions in order of preference
    const modelCandidates = [
      "gemini-1.5-flash",
      "gemini-1.5-pro"
    ];
    
    for (const modelId of modelCandidates) {
      try {
        console.log(`Trying model: ${modelId}`);
        const client = genAI.getGenerativeModel({ 
          model: modelId,
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.9,
            maxOutputTokens: 512, // Reduced to avoid rate limits
          }
        });
        
        const result = await client.generateContent(prompt);
        const response = await result.response;
        console.log(`Model ${modelId} succeeded`);
        return response.text();
      } catch (error: any) {
        console.error(`Model ${modelId} failed:`, error.message);
        // Continue to next model
      }
    }
    
    return simulateAIResponse(userText, !!selectedImage);
  };

  // Luma AI Genie integration for 3D generation
  const generate3DWithLuma = async (prompt: string) => {
    setIsGenerating3D(true);
    try {
      // Simulate Luma AI Genie API call
      // In a real implementation, you would call the actual Luma API
      const response = await fetch('https://api.luma.ai/v1/generations', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_LUMA_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt,
          aspect_ratio: "16:9",
          duration: 5
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        return data.video_url;
      } else {
        throw new Error('Luma AI generation failed');
      }
    } catch (error) {
      console.error('Luma AI error:', error);
      // Fallback to static 3D model
      return null;
    } finally {
      setIsGenerating3D(false);
    }
  };

  const startListening = () => {
    if (!speechSupported || isListening) return;
    
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      send(transcript);
    };
    
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };
    
    recognition.start();
  };

  const stopListening = () => {
    setIsListening(false);
  };

  const speakText = (text: string) => {
    if (isSpeaking) return;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 0.8;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const send = async (text?: string) => {
    const content = (text ?? input).trim();
    if ((!content && !selectedImage) || isLoading) return;
    
    console.log("=== SEND FUNCTION DEBUG ===");
    console.log("Content:", content);
    console.log("Selected image:", selectedImage);
    console.log("Active feature:", activeFeature);
    console.log("Can make request:", canMakeRequest);
    console.log("==========================");
    
    const currentFeature = activeFeature; // Store before clearing
    
    const userMsg: ChatMessage = { 
      id: crypto.randomUUID(), 
      role: "user", 
      content: content || "Image uploaded",
      image: selectedImage || undefined,
      feature: currentFeature || undefined,
      timestamp: new Date()
    };
    
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setSelectedImage(null);
    setActiveFeature(null);
    setIsLoading(true);

    // Check if user wants to switch to a different model
    const detectedModelId = detectModelFromInput(content);
    if (detectedModelId && detectedModelId !== currentModelId) {
      setCurrentModelId(detectedModelId);
      const switchMessage: ChatMessage = { 
        id: crypto.randomUUID(), 
        role: "assistant", 
        content: `Switching to ${CATALOG[detectedModelId].title} model...`,
        timestamp: new Date()
      };
      setMessages((m) => [...m, switchMessage]);
    }

    try {
      console.log("Calling askGemini with:", content);
      console.log("Current model:", model);
      console.log("Active feature:", currentFeature);
      const reply = await askGemini(content);
      console.log("Received reply:", reply);
      
      const botMsg: ChatMessage = { 
        id: crypto.randomUUID(), 
        role: "assistant", 
        content: reply,
        feature: currentFeature || undefined,
        timestamp: new Date()
      };
      setMessages((m) => [...m, botMsg]);
      
      // Check if user wants to generate 3D content
      if (content.toLowerCase().includes('generate') || content.toLowerCase().includes('create') || content.toLowerCase().includes('make')) {
        const lumaPrompt = `3D model of ${content}`;
        await generate3DWithLuma(lumaPrompt);
      }
      
      // Auto-speak the response
      speakText(reply);
    } catch (error: any) {
      console.error("Send error:", error);
      const botMsg: ChatMessage = { 
        id: crypto.randomUUID(), 
        role: "assistant", 
        content: `Error: ${error.message || "Failed to process request"}`,
        timestamp: new Date()
      };
      setMessages((m) => [...m, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <CustomCursor />
      
      {/* Header */}
      <div className="bg-background/50 backdrop-blur-sm border-b border-border sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary/70 rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Design Fusion AI
                </h1>
                <p className="text-sm text-muted-foreground">3D Design • Electronics • Simulation • Cost Analysis</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => void send(model ? `Tell me about ${model.title}` : "Hello, can you respond?")}
                disabled={!canMakeRequest}
              >
                Test AI
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/models">Back to models</Link>
              </Button>
              <div className="text-sm text-muted-foreground">
                Simulation Workspace
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[calc(100vh-200px)]">
          
          {/* Feature Selection Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">AI Features</h3>
            <div className="space-y-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeature(feature.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                      activeFeature === feature.id
                        ? `${feature.color} shadow-lg scale-105 text-white`
                        : 'bg-card hover:bg-accent text-card-foreground'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{feature.label}</span>
                  </button>
                );
              })}
            </div>
            
            <div className="bg-card rounded-lg p-4 mt-6 border">
              <h4 className="text-sm font-semibold text-card-foreground mb-2">Quick Actions</h4>
              <div className="space-y-2">
                {model ? (
                  <>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start gap-2"
                      onClick={() => void send(`What are the key components for ${model.title}?`)}
                      disabled={!canMakeRequest}
                    >
                      <Cpu className="h-4 w-4" />
                      Components
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start gap-2"
                      onClick={() => void send(`What's the cost estimate for ${model.title}?`)}
                      disabled={!canMakeRequest}
                    >
                      <Calculator className="h-4 w-4" />
                      Cost Analysis
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start gap-2"
                      onClick={() => void send(`How do I optimize ${model.title} design?`)}
                      disabled={!canMakeRequest}
                    >
                      <Lightbulb className="h-4 w-4" />
                      Optimization
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start gap-2"
                      onClick={() => void send(`Run simulation for ${model.title}`)}
                      disabled={!canMakeRequest}
                    >
                      <Zap className="h-4 w-4" />
                      Simulation
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start gap-2"
                      onClick={() => void send("Show me the amplifier circuit")}
                      disabled={!canMakeRequest}
                    >
                      <Wallet className="h-4 w-4" />
                      Amplifier
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start gap-2"
                      onClick={() => void send("How do I design a bridge?")}
                      disabled={!canMakeRequest}
                    >
                      <ListChecks className="h-4 w-4" />
                      Bridge Design
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start gap-2"
                      onClick={() => void send("Explain LED blinker circuit")}
                      disabled={!canMakeRequest}
                    >
                      <Lightbulb className="h-4 w-4" />
                      LED Circuit
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="bg-card rounded-lg p-4 mt-4 border">
              <h4 className="text-sm font-semibold text-card-foreground mb-2">Quick Stats</h4>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Active Projects:</span>
                  <span>1</span>
                </div>
                <div className="flex justify-between">
                  <span>Cost Saved:</span>
                  <span>$127</span>
                </div>
                <div className="flex justify-between">
                  <span>Time Saved:</span>
                  <span>15h</span>
                </div>
              </div>
        </div>

          </div>

          {/* 3D Model Viewer - Middle Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">3D Model Viewer</h3>
            <Card className="border-border bg-background/95 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-background/80 p-3">
              <div className="relative h-[400px] w-full rounded-md border overflow-hidden bg-gradient-to-br from-muted/20 to-muted/10">
                {glbUrl ? (
                  <>
                    {(viewerLoading || isGenerating3D) && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-background/80 backdrop-blur-sm">
                        <div className="text-sm text-muted-foreground">
                          {isGenerating3D ? "Generating 3D model with Luma AI..." : `Loading 3D model… ${viewerProgress}%`}
                        </div>
                        <div className="h-2 w-24 overflow-hidden rounded bg-muted">
                          <div className="h-full bg-primary transition-all" style={{ width: `${viewerProgress}%` }} />
                        </div>
                        {isGenerating3D && (
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <RefreshCw className="h-3 w-3 animate-spin" />
                            Using Luma AI Genie
                          </div>
                        )}
                      </div>
                    )}
                    <ModelViewer
                      src={glbUrl}
                      poster={model?.image}
                      alt={model?.title ?? '3D model'}
                      onLoad={() => { 
                        console.log('3D model loaded successfully');
                        setViewerProgress(100); 
                        setViewerLoading(false); 
                      }}
                      onError={() => { 
                        console.error('3D model loading failed');
                        setViewerLoading(false); 
                      }}
                      onProgress={(p) => { 
                        console.log('3D model loading progress:', p);
                        setViewerProgress(p); 
                      }}
                    />
                  </>
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <div className="mb-2 text-sm font-medium">Interactive 3D Simulation</div>
                      <div className="text-xs text-muted-foreground">Ask me to switch models!</div>
                      <div className="mt-2 text-xs text-muted-foreground/70">
                        Try: "Show me the amplifier" or "Switch to eco house"
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-2">
                <h2 className="text-sm font-semibold">{model ? model.title : "Select a model"}</h2>
                <p className="mt-1 text-xs text-muted-foreground">Current 3D model view</p>
              </div>
            </Card>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-5 flex flex-col bg-card rounded-lg backdrop-blur-sm border h-[calc(100vh-200px)]">
            
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-3xl rounded-lg p-4 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground border border-border"
                    }`}
                  >
                    {message.image && (
            <div className="mb-3">
                        <img
                          src={message.image.preview}
                          alt="Uploaded"
                          className="max-w-xs rounded-lg border border-border"
                        />
                        <p className="text-xs text-muted-foreground mt-1">📎 {message.image.name}</p>
                      </div>
                    )}
                    
                    {message.feature && (
                      <div className="flex items-center space-x-2 mb-2">
                        <div className={`w-2 h-2 rounded-full ${features.find(f => f.id === message.feature)?.color || 'bg-gray-500'}`}></div>
                        <span className="text-xs text-muted-foreground">
                          {features.find(f => f.id === message.feature)?.label}
                        </span>
                      </div>
                    )}
                    
                    <div className="whitespace-pre-line text-sm leading-relaxed">
                      {message.content}
                    </div>
                    
                    {message.role === "assistant" && (
                      <div className="mt-2 flex gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => speakText(message.content)}
                          disabled={isSpeaking}
                          className="h-6 w-6 p-0"
                        >
                          {isSpeaking ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => stopSpeaking()}
                          disabled={!isSpeaking}
                          className="h-6 w-6 p-0"
                        >
                          <VolumeX className="h-3 w-3" />
                        </Button>
              </div>
                    )}
                    
                    <div className="text-xs text-muted-foreground mt-2">
                      {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
                </div>
              ))}

{isLoading && (
      <div className="flex justify-start">
        <div className="bg-muted rounded-lg p-4 border border-border">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span className="text-sm text-muted-foreground">AI is analyzing...</span>
          </div>
        </div>
      </div>
    )}
  </div>

            {/* Input Area */}
            <div className="border-t border-border p-4">
              {selectedImage && (
                <div className="mb-3 flex items-center space-x-3 bg-muted/30 rounded-lg p-3">
                  <img
                    src={selectedImage.preview}
                    alt="Preview"
                    className="w-12 h-12 object-cover rounded border border-border"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{selectedImage.name}</p>
                    <p className="text-xs text-muted-foreground">Ready to analyze</p>
                  </div>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    ✕
                  </button>
                </div>
              )}

              {activeFeature && (
                <div className="mb-3 flex items-center space-x-2 text-sm">
                  <div className={`w-3 h-3 rounded-full ${features.find(f => f.id === activeFeature)?.color}`}></div>
                  <span className="text-muted-foreground">
                    Focus: {features.find(f => f.id === activeFeature)?.label}
                  </span>
                  <button
                    onClick={() => setActiveFeature(null)}
                    className="text-muted-foreground hover:text-foreground ml-2"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="flex space-x-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-shrink-0"
                >
                  <Upload className="w-5 h-5" />
                </Button>

                <Input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(); } }}
                  placeholder={model ? `Ask about ${model.title} components, costs, or design...` : "Describe your project, ask for analysis, or upload an image..."}
                  className="flex-1"
                />

                {speechSupported && (
                  <Button
                    variant={isListening ? "destructive" : "outline"}
                    size="icon"
                    onClick={isListening ? stopListening : startListening}
                    disabled={isLoading}
                  >
                    {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  </Button>
                )}

                <Button
                  type="button"
                  onClick={() => void send()}
                  disabled={(!input.trim() && !selectedImage) || isLoading || !canMakeRequest}
                  className="flex-shrink-0"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>

              <div className="mt-2 flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  💡 Try: {model ? `"How to optimize ${model.title}", "What components do I need", "Why is this design better", "Calculate the cost", "Compare with alternatives"` : '"How to design a robot arm", "What materials should I use", "Why choose this approach", "Calculate power requirements", "Compare design options"'}
                </div>
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${canMakeRequest ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <span className="text-xs text-muted-foreground">
                    {canMakeRequest ? 'Ready' : 'Rate Limited'}
                  </span>
                </div>
              </div>
            </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Simulations;

function TiltPreview({ imageUrl, title, badge }: { imageUrl?: string; title?: string; badge?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -10;
    const ry = ((x / rect.width) - 0.5) * 10;
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.01)`;
  };
  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
  };
  return (
    <div className="relative aspect-video overflow-hidden" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {imageUrl ? (
        <div ref={ref} className="h-full w-full transition-transform duration-150 ease-out will-change-transform">
          <img src={imageUrl} alt={title ?? "preview"} className="h-full w-full object-cover" />
        </div>
      ) : (
        <div className="flex h-full w-full items-center justify-center text-muted-foreground">No model selected</div>
      )}
      {badge && (<div className="pointer-events-none absolute left-4 top-4"><Badge variant="secondary">{badge}</Badge></div>)}
    </div>
  );
}

function getGlbForModel(modelId: string | null): string | null {
  // Map selected models to GLB assets; return null if none mapped.
  const map: Record<string, string> = {
    // Circuit models
    "ckt-1": "/models/sunstrip_led_bar.glb", // LED Blinker
    "ckt-2": "/models/amplifier_mat.glb", // Amplifier
    "ckt-3": "/models/power_supply.glb", // Power Supply (placeholder)
    "ckt-4": "/models/oscillator.glb", // Oscillator (placeholder)
    "ckt-5": "/models/sensor_board.glb", // Sensor Board (placeholder)
    "ckt-6": "/models/motor_driver.glb", // Motor Driver (placeholder)
    
    // 3D Design models
    "bldg-1": "/models/modern_villa.glb", // Modern Villa (placeholder)
    "bldg-2": "/models/office_tower.glb", // Office Tower (placeholder)
    "bldg-3": "/models/dae_diorama_-_eco_house.glb", // Eco House
    "bldg-4": "/models/helix_bridge.glb", // Bridge Concept
    "bldg-5": "/models/museum_pavilion.glb", // Museum Pavilion (placeholder)
    "bldg-6": "/models/lebanon_tn_cumberland_university.glb", // Campus Block
  };
  return (modelId && map[modelId]) || null;
}

type ModelViewerProps = {
  src: string;
  poster?: string;
  alt?: string;
  onLoad?: () => void;
  onError?: () => void;
  onProgress?: (percent: number) => void;
};

function ModelViewer({ src, poster, alt, onLoad, onError, onProgress }: ModelViewerProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current as any;
    if (!el) return;
    
    // Wait for model-viewer to be defined
    const initModelViewer = () => {
      if (customElements.get('model-viewer')) {
        // Set attributes
        el.setAttribute('src', src);
        if (poster) el.setAttribute('poster', poster);
        el.setAttribute('camera-controls', '');
        el.setAttribute('auto-rotate', '');
        el.setAttribute('shadow-intensity', '0.8');
        el.setAttribute('exposure', '1.0');
        el.setAttribute('interaction-policy', 'allow-when-focused');
        el.setAttribute('touch-action', 'pan-y');
        if (alt) el.setAttribute('alt', alt);

        const handleLoad = () => { 
          console.log('Model loaded successfully');
          onLoad && onLoad(); 
        };
        const handleError = (e: any) => { 
          console.error('Model loading error:', e);
          onError && onError(); 
        };
        const handleProgress = (e: any) => {
          const progress = Math.round(((e?.detail?.totalProgress ?? 0) as number) * 100);
          if (Number.isFinite(progress) && onProgress) onProgress(progress);
        };

        el.addEventListener('load', handleLoad);
        el.addEventListener('error', handleError);
        el.addEventListener('progress', handleProgress);
        
        return () => {
          el.removeEventListener('load', handleLoad);
          el.removeEventListener('error', handleError);
          el.removeEventListener('progress', handleProgress);
        };
      } else {
        // Retry after a short delay if model-viewer is not yet defined
        setTimeout(initModelViewer, 100);
      }
    };

    const cleanup = initModelViewer();
    return cleanup;
  }, [src, poster, alt, onLoad, onError, onProgress]);

  return (
    <div className="relative w-full h-full">
      <model-viewer
        ref={ref as unknown as React.RefObject<any>}
        style={{ 
          width: '100%', 
          height: '100%', 
          background: 'transparent',
          '--progress-bar-color': 'hsl(var(--primary))',
          '--progress-mask': 'hsl(var(--muted))'
        } as any}
      />
    </div>
  );
}


