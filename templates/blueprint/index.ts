import type { TemplateModule } from "@/templates/types";
import { BlueprintNavbar } from "./Navbar";
import { BlueprintFooter } from "./Footer";
import { BlueprintHomeView } from "./HomeView";
import { BlueprintProjectsView } from "./ProjectsView";
import { BlueprintProjectView } from "./ProjectView";

export const blueprintTemplate: TemplateModule = {
  Navbar: BlueprintNavbar,
  Footer: BlueprintFooter,
  HomeView: BlueprintHomeView,
  ProjectsView: BlueprintProjectsView,
  ProjectView: BlueprintProjectView,
};
