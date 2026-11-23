import type { TemplateKey } from "@/config/themes";
import type { TemplateModule } from "./types";
import { precisionGridTemplate } from "./precision-grid";
import { digitalObservatoryTemplate } from "./digital-observatory";
import { blueprintTemplate } from "./blueprint";

/**
 * Compile-time checked mapping from every `TemplateKey` in `config/themes.ts`
 * to its layout shell module. Adding a new template to `config/themes.ts`
 * requires registering its `TemplateModule` here.
 */
export const templateRegistry = {
  "precision-grid": precisionGridTemplate,
  "digital-observatory": digitalObservatoryTemplate,
  blueprint: blueprintTemplate,
} satisfies Record<TemplateKey, TemplateModule>;

export function getTemplateModule(key: TemplateKey): TemplateModule {
  return templateRegistry[key];
}
