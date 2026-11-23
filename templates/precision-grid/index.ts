import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import type { TemplateModule } from "@/templates/types";
import { PrecisionGridHomeView } from "./HomeView";
import { PrecisionGridProjectsView } from "./ProjectsView";
import { PrecisionGridProjectView } from "./ProjectView";

export const precisionGridTemplate: TemplateModule = {
  Navbar,
  Footer,
  HomeView: PrecisionGridHomeView,
  ProjectsView: PrecisionGridProjectsView,
  ProjectView: PrecisionGridProjectView,
};
