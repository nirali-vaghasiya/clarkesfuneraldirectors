// src/components/maintenance/MaintenancePage.tsx
import { MaintenanceBlock } from "@/components/maintenance/MaintenanceBlock";
import { backgroundStyle, pageStyle } from "@/lib/maintenance-style";
import type { MaintenanceSettings, MaintenanceTheme } from "@/types/maintenance";

// Where the content box sits, as set in the Maintenance plugin
const POSITION_CLASS: Record<MaintenanceTheme["content_position"], string> = {
  left: "mt-20 mr-auto mb-auto",
  right: "mt-20 ml-auto mb-auto",
  center: "mt-20 mx-auto mb-auto",
  middle: "mx-auto my-auto",
  bottom: "mx-auto mt-auto",
};

export function MaintenancePage({ settings }: { settings: MaintenanceSettings }) {
  const { theme } = settings;
  const blocks = theme.modules.filter((block) => block.type !== "footer");
  const footers = theme.modules.filter((block) => block.type === "footer");

  const boxStyle = {
    maxWidth: theme.content_width,
    backgroundColor: theme.content_overlay ? (theme.overlay_color ?? undefined) : undefined,
    boxShadow:
      theme.content_overlay && theme.overlay_shadow ? `0 0 10px 0 ${theme.overlay_shadow}` : undefined,
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden" style={pageStyle(theme)}>
      <div aria-hidden className="absolute -inset-[5%] bg-cover bg-center" style={backgroundStyle(theme)} />
      <div className="relative z-10 flex min-h-screen flex-col px-4 py-10">
        <div className={`w-full ${POSITION_CLASS[theme.content_position]}`} style={boxStyle}>
          {blocks.map((block) => (
            <MaintenanceBlock key={block.id} block={block} />
          ))}
        </div>
        <div className="mx-auto mt-8 w-full" style={{ maxWidth: theme.content_width }}>
          {footers.map((block) => (
            <MaintenanceBlock key={block.id} block={block} />
          ))}
        </div>
      </div>
    </main>
  );
}
