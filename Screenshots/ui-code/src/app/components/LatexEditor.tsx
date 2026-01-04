import { useState } from "react";
import katex from "katex";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { ZoomIn, ZoomOut, X, Copy, Download, Play, Settings, HelpCircle, Library, Sparkles, Clock, PanelRightOpen, PanelRightClose, Keyboard, FileCode2 } from "lucide-react";
import { SettingsDialog } from "./SettingsDialog";
import { LibraryBrowser } from "./LibraryBrowser";
import { SymbolPalette } from "./SymbolPalette";
import { TymDialog } from "./TymDialog";
import { HistoryPanel } from "./HistoryPanel";
import { QuickExportMenu } from "./QuickExportMenu";
import { KeyboardShortcutsDialog } from "./KeyboardShortcutsDialog";

const defaultLatex = "R_{\\mu\\nu} - \\frac{1}{2}g_{\\mu\\nu}R = 8\\pi G_NT_{\\mu\\nu}";
const sampleLatex = "R_{\\mu\\nu} - \\frac{1}{2} \\frac{1}{2}\\, g_{\\mu\\nu} R = 8\\pi G_N T_{\\mu\\nu}";

export function LatexEditor() {
  const [latex, setLatex] = useState(sampleLatex);
  const [renderedHtml, setRenderedHtml] = useState("");
  const [useMathMode, setUseMathMode] = useState(true);
  const [mathMode, setMathMode] = useState("\\[...\\]");
  const [fontSize, setFontSize] = useState("(default)");
  const [foregroundColor, setForegroundColor] = useState("#000000");
  const [backgroundColor, setBackgroundColor] = useState("#FFFFFF");
  const [zoom, setZoom] = useState(1);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [symbolPaletteOpen, setSymbolPaletteOpen] = useState(false);
  const [tymOpen, setTymOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [keyboardShortcutsOpen, setKeyboardShortcutsOpen] = useState(false);

  const renderLatex = () => {
    try {
      const latexToRender = useMathMode ? latex : `\\text{${latex}}`;
      const html = katex.renderToString(latexToRender, {
        throwOnError: false,
        displayMode: true,
      });
      setRenderedHtml(html);
    } catch (error) {
      console.error("Error rendering LaTeX:", error);
    }
  };

  const handleCopy = () => {
    // Copy the rendered formula as an image (simplified - just copy text for now)
    navigator.clipboard.writeText(latex);
  };

  const handleSave = () => {
    // Save the formula
    const blob = new Blob([latex], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formula.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.1, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.1, 0.5));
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
          <h1 className="text-sm font-semibold">KLatexFormula</h1>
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
          {/* LaTeX Input */}
          <div className="mb-4">
            <textarea
              value={latex}
              onChange={(e) => setLatex(e.target.value)}
              className="w-full h-24 p-3 border border-gray-300 rounded font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter LaTeX formula..."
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
              onClick={renderLatex}
              className="px-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full"
            >
              <Play className="w-4 h-4 mr-2" />
              Run LaTeX
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={() => setSymbolPaletteOpen(true)}
              title="Partial Derivative"
            >
              <span className="text-lg">∂</span>
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={() => setSymbolPaletteOpen(true)}
              title="Square Root"
            >
              <span className="text-lg">√</span>
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={() => setSymbolPaletteOpen(true)}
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
            {renderedHtml ? (
              <div
                style={{ 
                  transform: `scale(${zoom})`, 
                  transformOrigin: "center",
                  color: foregroundColor 
                }}
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            ) : (
              <div className="text-gray-400">Preview will appear here</div>
            )}
            
            {/* Action Buttons */}
            <div className="absolute bottom-4 right-4">
              <QuickExportMenu latex={latex} />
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
        <Tabs defaultValue="latex" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="latex">LaTeX</TabsTrigger>
            <TabsTrigger value="preamble">Preamble</TabsTrigger>
            <TabsTrigger value="image">Image</TabsTrigger>
            <TabsTrigger value="script">Script</TabsTrigger>
          </TabsList>
          <TabsContent value="latex" className="space-y-4 mt-4">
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

            {/* Use Math Mode */}
            <div className="flex items-center gap-2">
              <Checkbox 
                id="mathMode" 
                checked={useMathMode}
                onCheckedChange={(checked) => setUseMathMode(checked as boolean)}
              />
              <label htmlFor="mathMode" className="text-sm cursor-pointer">
                Use Math mode:
              </label>
            </div>

            {/* Math Mode Selector */}
            <div>
              <Select value={mathMode} onValueChange={setMathMode}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="\\[...\\]">\\[...\\]</SelectItem>
                  <SelectItem value="$...$">$...$</SelectItem>
                  <SelectItem value="\\(...\\)">\\(...\\)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Font */}
            <div>
              <label className="text-sm font-semibold mb-2 block">Font:</label>
              <div className="flex items-center gap-2 mb-2">
                <Select defaultValue="computer-modern">
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="computer-modern">Computer Modern (default font)</SelectItem>
                    <SelectItem value="times">Times</SelectItem>
                    <SelectItem value="helvetica">Helvetica</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <span className="text-lg">⚙</span>
                </Button>
              </div>
            </div>

            {/* Font Size */}
            <div>
              <label className="text-sm font-semibold mb-2 block">Font Size:</label>
              <div className="flex items-center gap-2">
                <Input 
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  className="flex-1"
                />
                <div className="flex flex-col">
                  <Button variant="outline" size="icon" className="h-5 w-6 rounded-b-none">
                    <span className="text-xs">▲</span>
                  </Button>
                  <Button variant="outline" size="icon" className="h-5 w-6 rounded-t-none border-t-0">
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
          <TabsContent value="preamble" className="mt-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">LaTeX preamble:</label>
              <textarea
                className="w-full h-32 p-2 border border-gray-300 rounded font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-amber-50"
                defaultValue={"\\usepackage{amsmath}\n\\usepackage{amssymb}\n\\usepackage{amsfonts}\n\\usepackage{esint}"}
              />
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
                    <SelectItem value="pt">Postscript Point</SelectItem>
                    <SelectItem value="px">Pixels</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {["Top", "Right", "Bottom", "Left"].map((side) => (
                <div key={side} className="flex items-center gap-2">
                  <label className="text-sm w-16">{side}:</label>
                  <Input className="w-16" defaultValue="0.00" />
                  <span className="text-sm">pt</span>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="script" className="mt-4 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">User Script:</label>
              <div className="flex items-center gap-2">
                <Select defaultValue="none">
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">&lt;none&gt;</SelectItem>
                    <SelectItem value="custom">custom-latex-cmd</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="border rounded p-4 min-h-[100px] bg-gray-50 flex items-center justify-center">
              <span className="text-sm text-gray-500">&lt;no user script selected&gt;</span>
            </div>
            <Button variant="outline" size="sm" className="w-full">
              View user script log ...
            </Button>
          </TabsContent>
        </Tabs>
      </div>

      {/* History Panel */}
      {showHistory && (
        <div className="w-72 bg-white rounded-lg shadow-lg overflow-hidden">
          <HistoryPanel onSelectFormula={(formula) => setLatex(formula)} />
        </div>
      )}

      {/* Settings Dialog */}
      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
      
      {/* Library Browser */}
      <LibraryBrowser 
        open={libraryOpen} 
        onOpenChange={setLibraryOpen}
        onSelectFormula={(formula) => setLatex(formula)}
      />
      
      {/* Symbol Palette */}
      <SymbolPalette 
        open={symbolPaletteOpen} 
        onOpenChange={setSymbolPaletteOpen}
        onInsertSymbol={(symbol) => setLatex((prev) => prev + symbol)}
      />

      {/* TYM Dialog */}
      <TymDialog 
        open={tymOpen} 
        onOpenChange={setTymOpen}
        onInsert={(code) => setLatex((prev) => prev + code)}
      />

      {/* Keyboard Shortcuts Dialog */}
      <KeyboardShortcutsDialog 
        open={keyboardShortcutsOpen} 
        onOpenChange={setKeyboardShortcutsOpen}
      />
    </div>
  );
}
