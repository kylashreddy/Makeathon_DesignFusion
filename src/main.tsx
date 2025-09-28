import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <>
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="inline-flex items-center text-2xl md:text-3xl font-extrabold tracking-tight text-white hover:scale-105 transition-transform" aria-label="Home">
              Design Fusion
            </a>
            <div className="hidden md:flex items-center gap-6 text-base text-foreground font-medium">
              <a href="/" className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm px-1 py-0.5">Home</a>
              <a href="/models" className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm px-1 py-0.5">Models</a>
              <a href="/simulations" className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm px-1 py-0.5">Simulations</a>
              <a href="/collaborations" className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm px-1 py-0.5">Collaborations</a>
              <a href="/about" className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm px-1 py-0.5">About</a>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a href="/login" className="text-base px-3 py-2 rounded-md border hover:bg-background/60">Log in</a>
            <a href="/signup" className="text-base px-3 py-2 rounded-md bg-primary text-primary-foreground">Sign up</a>
          </div>
        </div>
      </div>
    </nav>
    <App />
  </>
);
