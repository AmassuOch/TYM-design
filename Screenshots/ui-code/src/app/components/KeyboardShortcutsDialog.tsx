import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Separator } from "./ui/separator";

interface KeyboardShortcutsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const shortcuts = [
  {
    category: "General",
    items: [
      { keys: ["Ctrl", "Enter"], description: "Render Typst formula" },
      { keys: ["Ctrl", "S"], description: "Save formula" },
      { keys: ["Ctrl", "C"], description: "Copy formula" },
      { keys: ["Ctrl", "V"], description: "Paste" },
      { keys: ["Ctrl", "Z"], description: "Undo" },
      { keys: ["Ctrl", "Shift", "Z"], description: "Redo" },
      { keys: ["F1"], description: "Show help" },
      { keys: ["Escape"], description: "Close dialog" },
    ],
  },
  {
    category: "Editor",
    items: [
      { keys: ["Ctrl", "+"], description: "Zoom in preview" },
      { keys: ["Ctrl", "-"], description: "Zoom out preview" },
      { keys: ["Ctrl", "0"], description: "Reset zoom" },
      { keys: ["Tab"], description: "Insert tab / Navigate" },
      { keys: ["Ctrl", "/"], description: "Toggle comment" },
      { keys: ["Ctrl", "D"], description: "Duplicate line" },
    ],
  },
  {
    category: "Navigation",
    items: [
      { keys: ["Ctrl", "L"], description: "Open Library" },
      { keys: ["Ctrl", "H"], description: "Toggle History panel" },
      { keys: ["Ctrl", "P"], description: "Open Symbol Palette" },
      { keys: ["Ctrl", ","], description: "Open Settings" },
    ],
  },
  {
    category: "Typst Quick Insert",
    items: [
      { keys: ["Ctrl", "Shift", "F"], description: "Insert frac(a, b)" },
      { keys: ["Ctrl", "Shift", "S"], description: "Insert sqrt()" },
      { keys: ["Ctrl", "Shift", "I"], description: "Insert integral" },
      { keys: ["Ctrl", "Shift", "E"], description: "Insert sum" },
      { keys: ["Ctrl", "^"], description: "Insert superscript ^" },
      { keys: ["Ctrl", "_"], description: "Insert subscript _" },
    ],
  },
];

export function KeyboardShortcutsDialog({ open, onOpenChange }: KeyboardShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-xl">⌨️</span>
            Keyboard Shortcuts
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {shortcuts.map((section, index) => (
            <div key={section.category}>
              {index > 0 && <Separator className="mb-4" />}
              <h3 className="font-semibold text-sm text-gray-700 mb-3">
                {section.category}
              </h3>
              <div className="grid gap-2">
                {section.items.map((shortcut) => (
                  <div
                    key={shortcut.description}
                    className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-gray-50"
                  >
                    <span className="text-sm text-gray-600">
                      {shortcut.description}
                    </span>
                    <div className="flex items-center gap-1">
                      {shortcut.keys.map((key, i) => (
                        <span key={i} className="flex items-center">
                          <kbd className="px-2 py-1 text-xs font-mono bg-gray-100 border border-gray-300 rounded shadow-sm">
                            {key}
                          </kbd>
                          {i < shortcut.keys.length - 1 && (
                            <span className="mx-1 text-gray-400">+</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-xs text-gray-500 text-center pt-4 border-t">
          Press <kbd className="px-1 py-0.5 bg-gray-100 border rounded text-xs">?</kbd> anytime to show this help
        </div>
      </DialogContent>
    </Dialog>
  );
}
