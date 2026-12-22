"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProjectList } from "@/components/sections/ProjectList";
import { Credentials } from "@/components/sections/Credentials";
import { ArchitectureDrawer } from "@/components/sections/ArchitectureDrawer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import type { Project } from "@/data/projects";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main>
        <Hero />
        <ProjectList onSelectProject={setSelectedProject} />
        <Credentials />
      </main>

      <Footer />

      <ArchitectureDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}