import { useState } from "react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "./ui/dropdown-menu";
import { 
  Copy, 
  Download, 
  Move, 
  Image, 
  FileText, 
  FileImage,
  Check
} from "lucide-react";

interface QuickExportMenuProps {
  onExport?: (format: string, action: "drag" | "copy" | "save") => void;
  typst: string;
}

const exportFormats = [
  { id: "png", label: "PNG Image", icon: FileImage },
  { id: "svg", label: "SVG Vector", icon: FileImage },
  { id: "pdf", label: "PDF Document", icon: FileText },
  { id: "eps", label: "EPS (PostScript)", icon: FileText },
  { id: "typst", label: "Typst Code", icon: FileText },
];

export function QuickExportMenu({ onExport, typst }: QuickExportMenuProps) {
  const [dragFormat, setDragFormat] = useState("png");
  const [copyFormat, setCopyFormat] = useState("png");
  const [saveFormat, setSaveFormat] = useState("png");
  const [lastAction, setLastAction] = useState<string | null>(null);

  const handleAction = (action: "drag" | "copy" | "save", format: string) => {
    setLastAction(`${action}-${format}`);
    
    if (action === "copy") {
      if (format === "typst") {
        navigator.clipboard.writeText(typst);
      } else {
        // In a real app, would copy the rendered image
        navigator.clipboard.writeText(typst);
      }
    } else if (action === "save") {
      // In a real app, would save in the selected format
      const blob = new Blob([typst], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `formula.${format === "typst" ? "typ" : format}`;
      a.click();
      URL.revokeObjectURL(url);
    }

    if (onExport) {
      onExport(format, action);
    }

    // Reset last action indicator after 2 seconds
    setTimeout(() => setLastAction(null), 2000);
  };

  return (
    <div className="flex flex-col gap-1">
      {/* DRAG Button */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-16 h-7 text-xs font-medium justify-center"
          >
            {lastAction?.startsWith("drag") ? (
              <Check className="w-3 h-3 text-green-500" />
            ) : (
              "DRAG"
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel className="text-xs text-gray-500">
            Drag as format
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {exportFormats.map((format) => (
            <DropdownMenuItem
              key={format.id}
              onClick={() => {
                setDragFormat(format.id);
                handleAction("drag", format.id);
              }}
              className="flex items-center gap-2"
            >
              <format.icon className="w-4 h-4" />
              <span className="flex-1">{format.label}</span>
              {dragFormat === format.id && (
                <Check className="w-4 h-4 text-blue-500" />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* COPY Button */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-16 h-7 text-xs font-medium justify-center"
          >
            {lastAction?.startsWith("copy") ? (
              <Check className="w-3 h-3 text-green-500" />
            ) : (
              "COPY"
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel className="text-xs text-gray-500">
            Copy as format
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {exportFormats.map((format) => (
            <DropdownMenuItem
              key={format.id}
              onClick={() => {
                setCopyFormat(format.id);
                handleAction("copy", format.id);
              }}
              className="flex items-center gap-2"
            >
              <format.icon className="w-4 h-4" />
              <span className="flex-1">{format.label}</span>
              {copyFormat === format.id && (
                <Check className="w-4 h-4 text-blue-500" />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* SAVE Button */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-16 h-7 text-xs font-medium justify-center"
          >
            {lastAction?.startsWith("save") ? (
              <Check className="w-3 h-3 text-green-500" />
            ) : (
              "SAVE"
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel className="text-xs text-gray-500">
            Save as format
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {exportFormats.map((format) => (
            <DropdownMenuItem
              key={format.id}
              onClick={() => {
                setSaveFormat(format.id);
                handleAction("save", format.id);
              }}
              className="flex items-center gap-2"
            >
              <format.icon className="w-4 h-4" />
              <span className="flex-1">{format.label}</span>
              {saveFormat === format.id && (
                <Check className="w-4 h-4 text-blue-500" />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
