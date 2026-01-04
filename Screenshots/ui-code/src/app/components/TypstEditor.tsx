import { useState, useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { ZoomIn, ZoomOut, X, Play, Settings, HelpCircle, Library, Sparkles, Clock, PanelRightClose, FileCode2, Eraser } from "lucide-react";
import { TypstRenderer } from "./TypstRenderer";
import { TypstSymbolPalette } from "./TypstSymbolPalette";
import { SettingsDialog } from "./SettingsDialog";
import { LibraryBrowser } from "./LibraryBrowser";
import { TymDialog } from "./TymDialog";
import { HistoryPanel } from "./HistoryPanel";
import { QuickExportMenu } from "./QuickExportMenu";
import { KeyboardShortcutsDialog } from "./KeyboardShortcutsDialog";

// Sample Typst formulas
const defaultTypst = "R_(mu nu) - 1/2 g_(mu nu) R = 8 pi G_N T_(mu nu)";
const sampleTypst = "R_(mu nu) - 1/2 g_(mu nu) R = 8 pi G_N T_(mu nu)";

export function TypstEditor() {
  const [typstCode, setTypstCode] = useState(sampleTypst);
  const [useMathMode, setUseMathMode] = useState(true);
  const [mathMode, setMathMode] = useState("display");
  const [fontSize, setFontSize] = useState("12");
  const [foregroundColor, setForegroundColor] = useState("#000000");
  const [backgroundColor, setBackgroundColor] = useState("#FFFFFF");
  const [zoom, setZoom] = useState(1);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [symbolPaletteOpen, setSymbolPaletteOpen] = useState(false);
  const [tymOpen, setTymOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [keyboardShortcutsOpen, setKeyboardShortcutsOpen] = useState(false);
  const [renderKey, setRenderKey] = useState(0);
  const [renderError, setRenderError] = useState<string | null>(null);

  const handleRender = useCallback(() => {
    setRenderKey((prev) => prev + 1);
    setRenderError(null);
  }, []);

  const handleClear = () => {
    setTypstCode("");
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.1, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.1, 0.5));
  };

  const handleSymbolInsert = (symbol: string) => {
    setTypstCode((prev) => prev + " " + symbol);
  };

  const handleRenderError = (error: string) => {
    setRenderError(error);
  };

  return (
    <div className="flex gap-4 w-full max-w-7xl">
      {/* Main Editor Window */}
      <div className="flex-1 bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
        {/* Title Bar */}
        <div className="bg-gray-200 px-4 py-2 flex items-center justify-between border-b">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <h1 className="text-sm font-semibold">TYM - Typst Math Formula</h1>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6"
              onClick={() => setShowHistory(!showHistory)}
              title={showHistory ? "Hide History" : "Show History"}
            >
              {showHistory ? (
                <PanelRightClose className="w-4 h-4" />
              ) : (
                <Clock className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col p-6">
          {/* Typst Input */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Typst Math Expression</label>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Typst Syntax</span>
              </div>
            </div>
            <textarea
              value={typstCode}
              onChange={(e) => setTypstCode(e.target.value)}
              className="w-full h-24 p-3 border border-gray-300 rounded font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Typst math formula... (e.g., x^2 + y^2 = z^2)"
            />
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={() => setSymbolPaletteOpen(true)}
              title="Symbol Palette"
            >
              <Sparkles className="w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={handleClear}
              title="Clear"
            >
              <Eraser className="w-4 h-4" />
            </Button>
            <Button 
              onClick={handleRender}
              className="px-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full"
            >
              <Play className="w-4 h-4 mr-2" />
              Render
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={() => handleSymbolInsert("diff")}
              title="Partial Derivative"
            >
              <span className="text-lg">∂</span>
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={() => handleSymbolInsert("sqrt()")}
              title="Square Root"
            >
              <span className="text-lg">√</span>
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={() => handleSymbolInsert("integral")}
              title="Integral"
            >
              <span className="text-lg">∫</span>
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={() => setLibraryOpen(true)}
              title="Formula Library"
            >
              <Library className="w-4 h-4" />
            </Button>
          </div>

          {/* Preview Area */}
          <div 
            className="flex-1 bg-white border border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center min-h-[200px] relative"
            style={{ backgroundColor }}
          >
            {typstCode.trim() ? (
              <div
                style={{ 
                  transform: `scale(${zoom})`, 
                  transformOrigin: "center",
                }}
              >
                <TypstRenderer
                  key={renderKey}
                  code={typstCode}
                  displayMode={mathMode === "display"}
                  foregroundColor={foregroundColor}
                  backgroundColor="transparent"
                  fontSize={parseInt(fontSize) || 12}
                  onError={handleRenderError}
                />
              </div>
            ) : (
              <div className="text-gray-400">Preview will appear here</div>
            )}

            {/* Error Display */}
            {renderError && (
              <div className="absolute top-2 left-2 right-2 bg-red-50 border border-red-200 rounded p-2 text-xs text-red-600">
                {renderError}
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="absolute bottom-4 right-4">
              <QuickExportMenu typst={typstCode} />
            </div>

            {/* Zoom Controls */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                className="h-8 w-8"
                onClick={handleZoomOut}
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="flex items-center text-xs text-gray-500 w-12 justify-center">
                {Math.round(zoom * 100)}%
              </span>
              <Button 
                variant="outline" 
                size="icon" 
                className="h-8 w-8"
                onClick={handleZoomIn}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t flex items-center justify-center">
          <Button 
            variant="ghost" 
            size="sm"
            className="text-gray-600"
          >
            <X className="w-4 h-4 mr-2" />
            Quit
          </Button>
        </div>
      </div>

      {/* Settings Panel */}
      <div className="w-80 bg-white rounded-lg shadow-lg p-6 flex flex-col gap-4">
        <Tabs defaultValue="typst" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="typst">Typst</TabsTrigger>
            <TabsTrigger value="setup">Setup</TabsTrigger>
            <TabsTrigger value="image">Image</TabsTrigger>
            <TabsTrigger value="script">Script</TabsTrigger>
          </TabsList>
          <TabsContent value="typst" className="space-y-4 mt-4">
            {/* Colors */}
            <div>
              <label className="text-sm font-semibold mb-2 block">Colors</label>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs w-32">Fore/Background:</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={foregroundColor}
                    onChange={(e) => setForegroundColor(e.target.value)}
                    className="w-10 h-8 border border-gray-300 rounded cursor-pointer"
                  />
                  <Select defaultValue="fg">
                    <SelectTrigger className="w-16 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fg">FG</SelectItem>
                      <SelectItem value="bg">BG</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="w-10 h-8 border border-gray-300 rounded cursor-pointer"
                />
                <Select defaultValue="stroke">
                  <SelectTrigger className="w-20 h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stroke">Stroke</SelectItem>
                    <SelectItem value="fill">Fill</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Math Mode */}
            <div className="flex items-center gap-2">
              <Checkbox 
                id="mathMode" 
                checked={useMathMode}
                onCheckedChange={(checked) => setUseMathMode(checked as boolean)}
              />
              <label htmlFor="mathMode" className="text-sm cursor-pointer">
                Math mode:
              </label>
            </div>

            {/* Math Mode Selector */}
            <div>
              <Select value={mathMode} onValueChange={setMathMode}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="display">Display (block)</SelectItem>
                  <SelectItem value="inline">Inline</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Font */}
            <div>
              <label className="text-sm font-semibold mb-2 block">Font:</label>
              <div className="flex items-center gap-2 mb-2">
                <Select defaultValue="new-computer-modern">
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new-computer-modern">New Computer Modern</SelectItem>
                    <SelectItem value="libertinus">Libertinus Math</SelectItem>
                    <SelectItem value="fira">Fira Math</SelectItem>
                    <SelectItem value="dejavu">DejaVu Math</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <span className="text-lg">⚙</span>
                </Button>
              </div>
            </div>

            {/* Font Size */}
            <div>
              <label className="text-sm font-semibold mb-2 block">Font Size (pt):</label>
              <div className="flex items-center gap-2">
                <Input 
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  className="flex-1"
                  type="number"
                  min="6"
                  max="72"
                />
                <div className="flex flex-col">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-5 w-6 rounded-b-none"
                    onClick={() => setFontSize(String(Math.min(72, parseInt(fontSize || "12") + 1)))}
                  >
                    <span className="text-xs">▲</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-5 w-6 rounded-t-none border-t-0"
                    onClick={() => setFontSize(String(Math.max(6, parseInt(fontSize || "12") - 1)))}
                  >
                    <span className="text-xs">▼</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Style */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold">Style</label>
              <Select defaultValue="default">
                <SelectTrigger className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="bold">Bold</SelectItem>
                  <SelectItem value="italic">Italic</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" onClick={() => setSettingsOpen(true)}>
                Settings...
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="h-9 w-9"
                onClick={() => setKeyboardShortcutsOpen(true)}
                title="Keyboard Shortcuts"
              >
                <HelpCircle className="w-4 h-4 text-blue-500" />
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="setup" className="mt-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Typst Setup (Preamble):</label>
              <textarea
                className="w-full h-32 p-2 border border-gray-300 rounded font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-amber-50"
                defaultValue={`#set page(width: auto, height: auto, margin: 8pt)
#set text(font: "New Computer Modern")
// Add custom imports here:
// #import "@preview/physica:0.9.0": *`}
              />
              <p className="text-xs text-gray-500">
                Configure page, text, and imports for your Typst document.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="image" className="mt-4 space-y-4">
            <div className="flex items-center gap-2">
              <label className="text-sm w-28">DPI Resolution:</label>
              <Select defaultValue="600">
                <SelectTrigger className="w-20">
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
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="scale-vector" />
              <label htmlFor="scale-vector" className="text-sm">Scale Vector Formats:</label>
              <Input className="w-20" defaultValue="100.00" />
              <span className="text-sm">%</span>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="override-margins" />
              <label htmlFor="override-margins" className="text-sm">Override settings margins</label>
            </div>
            <div className="pl-4 space-y-2">
              <div className="flex items-center gap-2">
                <label className="text-sm w-16">Units:</label>
                <Select defaultValue="pt">
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pt">Point (pt)</SelectItem>
                    <SelectItem value="mm">Millimeter (mm)</SelectItem>
                    <SelectItem value="cm">Centimeter (cm)</SelectItem>
                    <SelectItem value="in">Inch (in)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {["Top", "Right", "Bottom", "Left"].map((side) => (
                <div key={side} className="flex items-center gap-2">
                  <label className="text-sm w-16">{side}:</label>
                  <Input className="w-16" defaultValue="8" />
                  <span className="text-sm">pt</span>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="script" className="mt-4 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Typst Packages:</label>
              <div className="flex items-center gap-2">
                <Select defaultValue="none">
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">&lt;none&gt;</SelectItem>
                    <SelectItem value="physica">@preview/physica:0.9.0</SelectItem>
                    <SelectItem value="cetz">@preview/cetz:0.2.2</SelectItem>
                    <SelectItem value="fletcher">@preview/fletcher:0.5.0</SelectItem>
                    <SelectItem value="polylux">@preview/polylux:0.3.1</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="border rounded p-4 min-h-[100px] bg-gray-50">
              <p className="text-sm text-gray-700 font-medium mb-2">Popular Packages:</p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• <code className="bg-gray-200 px-1 rounded">physica</code> - Physics notation</li>
                <li>• <code className="bg-gray-200 px-1 rounded">cetz</code> - Drawing & diagrams</li>
                <li>• <code className="bg-gray-200 px-1 rounded">fletcher</code> - Commutative diagrams</li>
                <li>• <code className="bg-gray-200 px-1 rounded">polylux</code> - Presentations</li>
              </ul>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full"
              onClick={() => window.open("https://typst.app/universe", "_blank")}
            >
              Browse Typst Universe...
            </Button>
          </TabsContent>
        </Tabs>
      </div>

      {/* History Panel */}
      {showHistory && (
        <div className="w-72 bg-white rounded-lg shadow-lg overflow-hidden">
          <HistoryPanel onSelectFormula={(formula) => setTypstCode(formula)} />
        </div>
      )}

      {/* Settings Dialog */}
      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
      
      {/* Library Browser */}
      <LibraryBrowser 
        open={libraryOpen} 
        onOpenChange={setLibraryOpen}
        onSelectFormula={(formula) => setTypstCode(formula)}
      />
      
      {/* Typst Symbol Palette */}
      <TypstSymbolPalette 
        open={symbolPaletteOpen} 
        onOpenChange={setSymbolPaletteOpen}
        onInsertSymbol={handleSymbolInsert}
      />

      {/* TYM Dialog */}
      <TymDialog 
        open={tymOpen} 
        onOpenChange={setTymOpen}
        onInsert={(code) => setTypstCode((prev) => prev + code)}
      />

      {/* Keyboard Shortcuts Dialog */}
      <KeyboardShortcutsDialog 
        open={keyboardShortcutsOpen} 
        onOpenChange={setKeyboardShortcutsOpen}
      />
    </div>
  );
}
