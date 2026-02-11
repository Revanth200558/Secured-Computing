import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Introduction } from "@/components/sections/Introduction";
import { Objective } from "@/components/sections/Objective";
import { Theory } from "@/components/sections/Theory";
import { Procedure } from "@/components/sections/Procedure";
import { CodeViewer } from "@/components/CodeViewer";
import { SimulationAnimation } from "@/components/SimulationAnimation";
import { Output } from "@/components/sections/Output";
import { QuizModule } from "@/components/QuizModule";
import { References } from "@/components/sections/References";

export const TrojanLab = () => {
  const [activeSection, setActiveSection] = useState("introduction");

  const renderSection = () => {
    switch (activeSection) {
      case "introduction":
        return <Introduction />;
      case "objective":
        return <Objective />;
      case "theory":
        return <Theory />;
      case "procedure":
        return (
          <div className="space-y-8">
            <Procedure />
            <SimulationAnimation />
          </div>
        );
      case "code":
        return <CodeViewer />;
      case "output":
        return <Output />;
      case "quiz":
        return <QuizModule />;
      case "references":
        return <References />;
      default:
        return <Introduction />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        <Sidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto p-6 md:p-8 max-w-6xl">
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  );
};