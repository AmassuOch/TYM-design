import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { 
  Monitor, 
  FileText, 
  Pencil, 
  Library, 
  ScrollText, 
  Settings,
  Check,
  X,
  FolderOpen,
  RefreshCw
} from "lucide-react";

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type SettingsTab = "interface" | "typst" | "editor" | "library" | "scripts" | "advanced";

const tabIcons: Record<SettingsTab, React.ReactNode> = {
  interface: <Monitor className="w-6 h-6" />,
  typst: <span className="text-xl font-serif font-bold">Typst</span>,
  editor: <Pencil className="w-6 h-6" />,
  library: <Library className="w-6 h-6" />,
  scripts: <Settings className="w-6 h-6" />,
  advanced: <Settings className="w-6 h-6" />,
};

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("interface");

  const tabs: { id: SettingsTab; label: string }[] = [
    { id: "interface", label: "Interface" },
    { id: "typst", label: "Typst" },
    { id: "editor", label: "Editor" },
    { id: "library", label: "Library" },
    { id: "scripts", label: "Scripts" },
    { id: "advanced", label: "Advanced" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader className="pb-0">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <span className="text-blue-600 font-italic">f</span>
            TYM - Settings
          </DialogTitle>
        </DialogHeader>

        {/* Tab Icons */}
        <div className="flex justify-center gap-1 py-4 border-b">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded transition-colors min-w-[70px] ${
                activeTab === tab.id
                  ? "bg-blue-100 border-2 border-blue-500"
                  : "hover:bg-gray-100 border-2 border-transparent"
              }`}
            >
              <div className={activeTab === tab.id ? "text-blue-600" : "text-gray-600"}>
                {tabIcons[tab.id]}
              </div>
              <span className={`text-xs ${activeTab === tab.id ? "text-blue-600" : "text-gray-600"}`}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto py-4 min-h-[350px]">
          {activeTab === "interface" && <InterfaceSettings />}
          {activeTab === "typst" && <TypstSettings />}
          {activeTab === "editor" && <EditorSettings />}
          {activeTab === "library" && <LibrarySettings />}
          {activeTab === "scripts" && <ScriptsSettings />}
          {activeTab === "advanced" && <AdvancedSettings />}
        </div>

        {/* Footer Buttons */}
        <DialogFooter className="border-t pt-4">
          <div className="flex gap-2 w-full justify-center">
            <Button variant="default" className="gap-2">
              <Check className="w-4 h-4" />
              OK
            </Button>
            <Button variant="outline" className="gap-2" onClick={() => onOpenChange(false)}>
              <X className="w-4 h-4" />
              Cancel
            </Button>
            <Button variant="outline" className="gap-2">
              <Check className="w-4 h-4" />
              Apply
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function InterfaceSettings() {
  return (
    <div className="space-y-6 px-2">
      {/* Application Language */}
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <Label className="w-40 text-sm">Application language:</Label>
          <Select defaultValue="english">
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">English Default</SelectItem>
              <SelectItem value="french">Français</SelectItem>
              <SelectItem value="german">Deutsch</SelectItem>
              <SelectItem value="spanish">Español</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-4">
          <Label className="w-40 text-sm">Show additional options as:</Label>
          <Select defaultValue="expand">
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="expand">Expand/Shrink Window</SelectItem>
              <SelectItem value="popup">Popup Dialog</SelectItem>
              <SelectItem value="sidebar">Sidebar Panel</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Preview Section */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">Preview</h3>
        <div className="space-y-2 pl-2">
          <div className="flex items-center gap-2">
            <Checkbox id="preview-typing" defaultChecked />
            <Label htmlFor="preview-typing" className="text-sm cursor-pointer">
              Preview formulas as you type
            </Label>
          </div>
          <div className="flex items-center gap-2 pl-6">
            <Checkbox id="preview-battery" defaultChecked />
            <Label htmlFor="preview-battery" className="text-sm cursor-pointer">
              ... except when on battery power
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="preview-tooltip" />
            <Label htmlFor="preview-tooltip" className="text-sm cursor-pointer">
              Show bigger preview in a tooltip on mouse hover
            </Label>
          </div>
        </div>
      </div>

      {/* Data Export Profiles */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">Data Export Profiles</h3>
        <div className="space-y-2 pl-2">
          <div className="flex items-center gap-4">
            <Label className="w-32 text-sm">Drag export profile:</Label>
            <Select defaultValue="png">
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="png">PNG</SelectItem>
                <SelectItem value="svg">SVG</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="eps">EPS</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-4">
            <Label className="w-32 text-sm">Copy export profile:</Label>
            <Select defaultValue="png">
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="png">PNG</SelectItem>
                <SelectItem value="svg">SVG</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="eps">EPS</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-4">
            <Label className="w-32 text-sm">Quick Menu Affects:</Label>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Checkbox id="quick-drag" defaultChecked />
                <Label htmlFor="quick-drag" className="text-sm cursor-pointer">Drag</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="quick-copy" defaultChecked />
                <Label htmlFor="quick-copy" className="text-sm cursor-pointer">Copy</Label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TypstSettings() {
  return (
    <div className="space-y-6 px-2">
      {/* Rendering Settings */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">Rendering Settings</h3>
        <div className="space-y-2 pl-2">
          <div className="flex items-center gap-2">
            <Checkbox id="auto-render" defaultChecked />
            <Label htmlFor="auto-render" className="text-sm cursor-pointer">
              Auto-render formula on typing
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Label className="w-28 text-sm">Render delay:</Label>
            <Input className="w-24" type="number" defaultValue="300" />
            <span className="text-sm text-gray-500">ms</span>
          </div>
          <div className="flex items-center gap-2">
            <Label className="w-28 text-sm">Display mode:</Label>
            <Select defaultValue="display">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="display">Display</SelectItem>
                <SelectItem value="inline">Inline</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Default Preamble */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">Default Preamble</h3>
        <div className="space-y-2 pl-2">
          <Label className="text-sm">Typst setup rules applied to all formulas:</Label>
          <textarea 
            className="w-full h-24 p-2 border border-gray-300 rounded text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
            defaultValue={`#set text(font: "New Computer Modern Math")
#set text(size: 12pt)`}
          />
        </div>
      </div>

      {/* WASM Module Settings */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">WASM Module</h3>
        <div className="space-y-2 pl-2">
          <div className="flex items-center gap-2">
            <Label className="w-28 text-sm">Status:</Label>
            <span className="text-sm text-green-600">✓ Loaded from CDN</span>
          </div>
          <div className="text-xs text-gray-500 pl-2">
            Typst runs in the browser via WebAssembly. No external dependencies required.
          </div>
        </div>
      </div>
    </div>
  );
}

function EditorSettings() {
  return (
    <div className="space-y-6 px-2">
      {/* General Editor Options */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">General Editor Options</h3>
        <div className="space-y-2 pl-2">
          <div className="flex items-center gap-2">
            <Checkbox id="tab-insert" />
            <Label htmlFor="tab-insert" className="text-sm cursor-pointer">
              Tab key inserts tab instead of passing on keyboard focus
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="wrap-lines" defaultChecked />
            <Label htmlFor="wrap-lines" className="text-sm cursor-pointer">
              Wrap long lines in Typst code editor
            </Label>
          </div>
        </div>
      </div>

      {/* Syntax Highlighting Options */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">Syntax Highlighting Options</h3>
        <div className="space-y-2 pl-2">
          <div className="flex items-center gap-2">
            <Checkbox id="syntax-enable" defaultChecked />
            <Label htmlFor="syntax-enable" className="text-sm cursor-pointer">
              Globally enable syntax highlighting
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="highlight-parens" />
            <Label htmlFor="highlight-parens" className="text-sm cursor-pointer">
              Highlight parens only, not whole expression
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="highlight-unclosed" defaultChecked />
            <Label htmlFor="highlight-unclosed" className="text-sm cursor-pointer">
              Highlight parens that aren't closed
            </Label>
          </div>
        </div>
      </div>

      {/* Insert Symbol */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">Insert Symbol</h3>
        <div className="space-y-2 pl-2">
          <div className="flex items-center gap-2">
            <Checkbox id="include-preamble" defaultChecked />
            <Label htmlFor="include-preamble" className="text-sm cursor-pointer">
              Include also necessary preamble definitions
            </Label>
          </div>
        </div>
      </div>
    </div>
  );
}

function LibrarySettings() {
  return (
    <div className="space-y-6 px-2">
      {/* Library Appearance and Behavior */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">Library Appearance and Behavior</h3>
        <div className="space-y-2 pl-2">
          <div className="flex items-center gap-2">
            <Checkbox id="restore-resources" />
            <Label htmlFor="restore-resources" className="text-sm cursor-pointer">
              Restore open resources at startup
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="confirm-close" defaultChecked />
            <Label htmlFor="confirm-close" className="text-sm cursor-pointer">
              Confirm before closing resources
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="tag-archive" defaultChecked />
            <Label htmlFor="tag-archive" className="text-sm cursor-pointer">
              Tagging a formula in History copies it to the Archive
            </Label>
          </div>
          <div className="flex items-center gap-4 mt-3">
            <Label className="w-24 text-sm">Icon View Flow:</Label>
            <Select defaultValue="top-bottom">
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="top-bottom">Top to Bottom</SelectItem>
                <SelectItem value="left-right">Left to Right</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-4">
            <Label className="w-24 text-sm">Preview size:</Label>
            <div className="flex items-center gap-2">
              <Input type="number" className="w-20" defaultValue="280" />
              <span className="text-sm">px</span>
              <span className="text-sm mx-2">x</span>
              <Input type="number" className="w-20" defaultValue="80" />
              <span className="text-sm">px</span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-blue-600 italic">
        Some settings may only affect newly opened resources.
      </p>
    </div>
  );
}

function ScriptsSettings() {
  const [selectedScript, setSelectedScript] = useState<string | null>(null);

  const scripts = [
    "applepagesexport.klfuserscript",
    "custom-latex-cmd.klfuserscript",
    "customtemplate.klfuserscript",
    "dvipng-backend.klfuserscript",
  ];

  return (
    <div className="space-y-4 px-2">
      {/* User Scripts */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm border-b pb-1">User Scripts</h3>
        <div className="border rounded p-2 bg-white">
          <div className="text-xs text-gray-500 mb-1">
            C:/Program Files (x86)/KLatexFormula-4.1.0/userscripts
          </div>
          <div className="space-y-1">
            {scripts.map((script) => (
              <div
                key={script}
                onClick={() => setSelectedScript(script)}
                className={`px-2 py-1 text-sm cursor-pointer rounded ${
                  selectedScript === script ? "bg-blue-100" : "hover:bg-gray-100"
                }`}
              >
                {script}
              </div>
            ))}
          </div>
        </div>
        <Button variant="outline" size="sm" className="w-full">
          Reload
        </Button>
      </div>

      {/* Script Tabs */}
      <div className="border rounded">
        <div className="flex border-b">
          <button className="px-4 py-2 text-sm border-b-2 border-blue-500 text-blue-600">
            Script Information
          </button>
          <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900">
            Script Settings
          </button>
          <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900">
            Interpreters
          </button>
        </div>
        <div className="p-4 min-h-[100px] flex items-center justify-center text-gray-500 text-sm">
          {selectedScript ? (
            <div>Script info for: {selectedScript}</div>
          ) : (
            <div>&lt;no user script selected or no settings for script&gt;</div>
          )}
        </div>
      </div>
    </div>
  );
}

function AdvancedSettings() {
  const [activeSubTab, setActiveSubTab] = useState("appearance");

  return (
    <div className="space-y-4 px-2">
      {/* Sub Tabs */}
      <div className="flex border-b">
        {["Appearance", "LaTeX & Image", "Syntax Highlighting", "Misc."].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab.toLowerCase().replace(/\s+/g, "-").replace("&", "and"))}
            className={`px-4 py-2 text-sm ${
              activeSubTab === tab.toLowerCase().replace(/\s+/g, "-").replace("&", "and")
                ? "border-b-2 border-blue-500 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Appearance Content */}
      {activeSubTab === "appearance" && (
        <div className="space-y-4">
          <div className="space-y-3">
            <h3 className="font-semibold text-sm border-b pb-1">Fonts</h3>
            <div className="space-y-2 pl-2">
              <div className="flex items-center gap-2">
                <Button variant="outline" className="flex-1 justify-start font-normal">
                  Application Font - click to change
                </Button>
                <Button variant="outline" size="sm">Presets</Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" className="flex-1 justify-start font-mono text-sm">
                  Main editor font - click to change
                </Button>
                <Button variant="outline" size="sm">Presets</Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" className="flex-1 justify-start font-mono text-sm">
                  Preamble editor font - click to change
                </Button>
                <Button variant="outline" size="sm">Presets</Button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox id="glow-effect" />
              <Label htmlFor="glow-effect" className="text-sm cursor-pointer">
                Display Equations Glow Effect
              </Label>
            </div>
            <div className="flex items-center gap-4 pl-6">
              <Label className="text-sm">Glow Color:</Label>
              <input
                type="color"
                defaultValue="#888888"
                className="w-10 h-8 border border-gray-300 rounded cursor-pointer"
              />
              <Label className="text-sm">radius:</Label>
              <Input type="number" className="w-16" defaultValue="4" />
              <span className="text-sm">px</span>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === "latex-and-image" && (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Label className="w-28 text-sm">DPI Resolution:</Label>
            <Select defaultValue="600">
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="72">72</SelectItem>
                <SelectItem value="150">150</SelectItem>
                <SelectItem value="300">300</SelectItem>
                <SelectItem value="600">600</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">Presets</Button>
            <Input type="number" className="w-20" defaultValue="600" />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="scale-vector" />
            <Label htmlFor="scale-vector" className="text-sm cursor-pointer">
              Scale Vector Formats:
            </Label>
            <Input className="w-24" defaultValue="100.00" />
            <span className="text-sm">%</span>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="override-margins" />
            <Label htmlFor="override-margins" className="text-sm cursor-pointer">
              Override settings margins
            </Label>
          </div>
          <div className="pl-6 space-y-2">
            <div className="flex items-center gap-4">
              <Label className="w-16 text-sm">Units:</Label>
              <Select defaultValue="pt">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pt">Postscript Point</SelectItem>
                  <SelectItem value="px">Pixels</SelectItem>
                  <SelectItem value="mm">Millimeters</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {["Top", "Right", "Bottom", "Left"].map((side) => (
              <div key={side} className="flex items-center gap-4">
                <Label className="w-16 text-sm">{side}:</Label>
                <Input type="number" className="w-20" defaultValue="0.00" step="0.01" />
                <span className="text-sm">pt</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === "syntax-highlighting" && (
        <div className="text-sm text-gray-600">
          Syntax highlighting configuration options...
        </div>
      )}

      {activeSubTab === "misc." && (
        <div className="text-sm text-gray-600">
          Miscellaneous settings...
        </div>
      )}
    </div>
  );
}
