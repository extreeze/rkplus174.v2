import { Consultation } from "./components/Consultation";
import { DarkEngineeringModules } from "./components/DarkEngineeringModules";
import { FactsDashboard } from "./components/FactsDashboard";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { CinematicHero } from "./components/CinematicHero";
import { ObjectsArchive } from "./components/ObjectsArchive";
import { ProcessTimeline } from "./components/ProcessTimeline";
import { StickyManifesto } from "./components/StickyManifesto";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <CinematicHero />
        <StickyManifesto />
        <ProcessTimeline />
        <DarkEngineeringModules />
        <FactsDashboard />
        <ObjectsArchive />
        <Consultation />
      </main>
      <Footer />
    </>
  );
}
