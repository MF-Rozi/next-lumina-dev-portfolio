import * as React from "react";
import {
  COLOR_TOKEN_CONTRACT,
  FONT_TOKEN_CONTRACT,
  RADIUS_TOKEN_CONTRACT,
  templates,
  validateTemplates,
  type ColorToken,
  type TemplateDefinition,
} from "@/config/themes";

function formatColorDeclarations(
  mode: "light" | "dark",
  palette: Record<ColorToken, string>
): string[] {
  return [
    `  color-scheme: ${mode};`,
    ...COLOR_TOKEN_CONTRACT.map((token) => `  ${token}: ${palette[token]};`),
  ];
}

/**
 * Pure SSR stylesheet builder for all registered templates.
 *
 * Emits:
 * 1. `[data-template="<key>"]` — font bindings, radii, and default light palette
 *    (so pre-JS first paint and no-JS environments immediately match the active template).
 * 2. `@media (prefers-color-scheme: dark)` for `[data-template="<key>"]:not([data-theme])`
 *    — zero-flash OS-dark paint before `next-themes` sets `data-theme`.
 * 3. `[data-template="<key>"][data-theme="dark"]` — explicit dark mode palette.
 */
export function buildTemplateStylesheet(
  registry: Record<string, TemplateDefinition> = templates
): string {
  validateTemplates(registry);

  const blocks: string[] = [];

  for (const template of Object.values(registry)) {
    const baseDeclarations = [
      ...FONT_TOKEN_CONTRACT.map((token) => `  ${token}: ${template.fonts[token]};`),
      ...RADIUS_TOKEN_CONTRACT.map((token) => `  ${token}: ${template.radii[token]};`),
      ...formatColorDeclarations("light", template.modes.light),
    ];

    const darkDeclarations = formatColorDeclarations("dark", template.modes.dark);

    blocks.push(
      `[data-template="${template.key}"],\n[data-template="${template.key}"][data-theme="light"] {\n${baseDeclarations.join("\n")}\n}`
    );

    blocks.push(
      `@media (prefers-color-scheme: dark) {\n  [data-template="${template.key}"]:not([data-theme]) {\n${darkDeclarations.map((line) => `  ${line}`).join("\n")}\n  }\n}`
    );

    blocks.push(
      `[data-template="${template.key}"][data-theme="dark"] {\n${darkDeclarations.join("\n")}\n}`
    );
  }

  return blocks.join("\n\n");
}

/**
 * Server Component rendered in `<head>` so `config/themes.ts` stays out of
 * the client bundle and authoritative template CSS is present before first paint.
 */
export function TemplateStyles() {
  const css = buildTemplateStylesheet(templates);

  return (
    <style
      id="porto-theme-registry"
      dangerouslySetInnerHTML={{ __html: css }}
    />
  );
}
