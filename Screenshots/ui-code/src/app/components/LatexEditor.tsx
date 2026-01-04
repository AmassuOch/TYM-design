import { useState } from "react";
import katex from "katex";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { ZoomIn, ZoomOut, X, Copy, Download, Play } from "lucide-react";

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
    <div className="flex gap-4 w-full max-w-6xl">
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
          <div className="w-12"></div>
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
            <Button variant="outline" size="icon" className="rounded-full">
              <span className="text-lg">✨</span>
            </Button>
            <Button 
              onClick={renderLatex}
              className="px-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full"
            >
              <Play className="w-4 h-4 mr-2" />
              Run LaTeX
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <span className="text-lg">∂</span>
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <span className="text-lg">√</span>
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <span className="text-lg">∫</span>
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
            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
              <div className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
                DRAG
              </div>
              <div className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
                COPY
              </div>
              <div className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
                SAVE
              </div>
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
              <Button variant="outline" size="sm">
                Settings...
              </Button>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <span className="text-blue-500">?</span>
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="preamble" className="mt-4">
            <div className="text-sm text-gray-600">Preamble settings...</div>
          </TabsContent>
          <TabsContent value="image" className="mt-4">
            <div className="text-sm text-gray-600">Image settings...</div>
          </TabsContent>
          <TabsContent value="script" className="mt-4">
            <div className="text-sm text-gray-600">Script settings...</div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
