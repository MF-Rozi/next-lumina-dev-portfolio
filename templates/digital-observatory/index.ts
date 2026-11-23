import type { TemplateModule } from "@/templates/types";
import { ObservatoryNavbar } from "./Navbar";
import { ObservatoryFooter } from "./Footer";
import { ObservatoryHomeView } from "./HomeView";
import { ObservatoryProjectsView } from "./ProjectsView";
import { ObservatoryProjectView } from "./ProjectView";

export const digitalObservatoryTemplate: TemplateModule = {
  Navbar: ObservatoryNavbar,
  Footer: ObservatoryFooter,
  HomeView: ObservatoryHomeView,
  ProjectsView: ObservatoryProjectsView,
  ProjectView: ObservatoryProjectView,
};
