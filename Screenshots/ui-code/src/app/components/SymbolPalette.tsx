import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Search } from "lucide-react";

interface SymbolPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInsertSymbol?: (latex: string) => void;
}

interface SymbolCategory {
  name: string;
  symbols: { latex: string; preview: string; description: string }[];
}

const symbolCategories: SymbolCategory[] = [
  {
    name: "Greek Letters",
    symbols: [
      { latex: "\\alpha", preview: "α", description: "alpha" },
      { latex: "\\beta", preview: "β", description: "beta" },
      { latex: "\\gamma", preview: "γ", description: "gamma" },
      { latex: "\\delta", preview: "δ", description: "delta" },
      { latex: "\\epsilon", preview: "ε", description: "epsilon" },
      { latex: "\\zeta", preview: "ζ", description: "zeta" },
      { latex: "\\eta", preview: "η", description: "eta" },
      { latex: "\\theta", preview: "θ", description: "theta" },
      { latex: "\\iota", preview: "ι", description: "iota" },
      { latex: "\\kappa", preview: "κ", description: "kappa" },
      { latex: "\\lambda", preview: "λ", description: "lambda" },
      { latex: "\\mu", preview: "μ", description: "mu" },
      { latex: "\\nu", preview: "ν", description: "nu" },
      { latex: "\\xi", preview: "ξ", description: "xi" },
      { latex: "\\pi", preview: "π", description: "pi" },
      { latex: "\\rho", preview: "ρ", description: "rho" },
      { latex: "\\sigma", preview: "σ", description: "sigma" },
      { latex: "\\tau", preview: "τ", description: "tau" },
      { latex: "\\upsilon", preview: "υ", description: "upsilon" },
      { latex: "\\phi", preview: "φ", description: "phi" },
      { latex: "\\chi", preview: "χ", description: "chi" },
      { latex: "\\psi", preview: "ψ", description: "psi" },
      { latex: "\\omega", preview: "ω", description: "omega" },
      { latex: "\\Gamma", preview: "Γ", description: "Gamma" },
      { latex: "\\Delta", preview: "Δ", description: "Delta" },
      { latex: "\\Theta", preview: "Θ", description: "Theta" },
      { latex: "\\Lambda", preview: "Λ", description: "Lambda" },
      { latex: "\\Xi", preview: "Ξ", description: "Xi" },
      { latex: "\\Pi", preview: "Π", description: "Pi" },
      { latex: "\\Sigma", preview: "Σ", description: "Sigma" },
      { latex: "\\Phi", preview: "Φ", description: "Phi" },
      { latex: "\\Psi", preview: "Ψ", description: "Psi" },
      { latex: "\\Omega", preview: "Ω", description: "Omega" },
    ],
  },
  {
    name: "Operators",
    symbols: [
      { latex: "\\pm", preview: "±", description: "plus-minus" },
      { latex: "\\mp", preview: "∓", description: "minus-plus" },
      { latex: "\\times", preview: "×", description: "times" },
      { latex: "\\div", preview: "÷", description: "division" },
      { latex: "\\cdot", preview: "·", description: "center dot" },
      { latex: "\\ast", preview: "∗", description: "asterisk" },
      { latex: "\\star", preview: "⋆", description: "star" },
      { latex: "\\circ", preview: "∘", description: "composition" },
      { latex: "\\bullet", preview: "•", description: "bullet" },
      { latex: "\\oplus", preview: "⊕", description: "circle plus" },
      { latex: "\\ominus", preview: "⊖", description: "circle minus" },
      { latex: "\\otimes", preview: "⊗", description: "circle times" },
      { latex: "\\oslash", preview: "⊘", description: "circle slash" },
      { latex: "\\odot", preview: "⊙", description: "circle dot" },
      { latex: "\\wedge", preview: "∧", description: "logical and" },
      { latex: "\\vee", preview: "∨", description: "logical or" },
      { latex: "\\cap", preview: "∩", description: "intersection" },
      { latex: "\\cup", preview: "∪", description: "union" },
    ],
  },
  {
    name: "Relations",
    symbols: [
      { latex: "\\leq", preview: "≤", description: "less or equal" },
      { latex: "\\geq", preview: "≥", description: "greater or equal" },
      { latex: "\\neq", preview: "≠", description: "not equal" },
      { latex: "\\sim", preview: "∼", description: "similar" },
      { latex: "\\approx", preview: "≈", description: "approximately" },
      { latex: "\\equiv", preview: "≡", description: "equivalent" },
      { latex: "\\cong", preview: "≅", description: "congruent" },
      { latex: "\\propto", preview: "∝", description: "proportional" },
      { latex: "\\subset", preview: "⊂", description: "subset" },
      { latex: "\\supset", preview: "⊃", description: "superset" },
      { latex: "\\subseteq", preview: "⊆", description: "subset or equal" },
      { latex: "\\supseteq", preview: "⊇", description: "superset or equal" },
      { latex: "\\in", preview: "∈", description: "element of" },
      { latex: "\\notin", preview: "∉", description: "not element of" },
      { latex: "\\ni", preview: "∋", description: "contains" },
      { latex: "\\parallel", preview: "∥", description: "parallel" },
      { latex: "\\perp", preview: "⊥", description: "perpendicular" },
    ],
  },
  {
    name: "Arrows",
    symbols: [
      { latex: "\\leftarrow", preview: "←", description: "left arrow" },
      { latex: "\\rightarrow", preview: "→", description: "right arrow" },
      { latex: "\\leftrightarrow", preview: "↔", description: "left-right arrow" },
      { latex: "\\Leftarrow", preview: "⇐", description: "double left arrow" },
      { latex: "\\Rightarrow", preview: "⇒", description: "double right arrow" },
      { latex: "\\Leftrightarrow", preview: "⇔", description: "double left-right" },
      { latex: "\\uparrow", preview: "↑", description: "up arrow" },
      { latex: "\\downarrow", preview: "↓", description: "down arrow" },
      { latex: "\\updownarrow", preview: "↕", description: "up-down arrow" },
      { latex: "\\mapsto", preview: "↦", description: "maps to" },
      { latex: "\\hookrightarrow", preview: "↪", description: "hook right arrow" },
      { latex: "\\hookleftarrow", preview: "↩", description: "hook left arrow" },
      { latex: "\\nearrow", preview: "↗", description: "northeast arrow" },
      { latex: "\\searrow", preview: "↘", description: "southeast arrow" },
      { latex: "\\swarrow", preview: "↙", description: "southwest arrow" },
      { latex: "\\nwarrow", preview: "↖", description: "northwest arrow" },
    ],
  },
  {
    name: "Calculus",
    symbols: [
      { latex: "\\int", preview: "∫", description: "integral" },
      { latex: "\\iint", preview: "∬", description: "double integral" },
      { latex: "\\iiint", preview: "∭", description: "triple integral" },
      { latex: "\\oint", preview: "∮", description: "contour integral" },
      { latex: "\\sum", preview: "∑", description: "summation" },
      { latex: "\\prod", preview: "∏", description: "product" },
      { latex: "\\coprod", preview: "∐", description: "coproduct" },
      { latex: "\\partial", preview: "∂", description: "partial" },
      { latex: "\\nabla", preview: "∇", description: "nabla/del" },
      { latex: "\\infty", preview: "∞", description: "infinity" },
      { latex: "\\lim", preview: "lim", description: "limit" },
      { latex: "\\frac{d}{dx}", preview: "d/dx", description: "derivative" },
    ],
  },
  {
    name: "Sets & Logic",
    symbols: [
      { latex: "\\forall", preview: "∀", description: "for all" },
      { latex: "\\exists", preview: "∃", description: "exists" },
      { latex: "\\nexists", preview: "∄", description: "not exists" },
      { latex: "\\emptyset", preview: "∅", description: "empty set" },
      { latex: "\\varnothing", preview: "⌀", description: "empty set variant" },
      { latex: "\\neg", preview: "¬", description: "negation" },
      { latex: "\\land", preview: "∧", description: "logical and" },
      { latex: "\\lor", preview: "∨", description: "logical or" },
      { latex: "\\mathbb{N}", preview: "ℕ", description: "natural numbers" },
      { latex: "\\mathbb{Z}", preview: "ℤ", description: "integers" },
      { latex: "\\mathbb{Q}", preview: "ℚ", description: "rationals" },
      { latex: "\\mathbb{R}", preview: "ℝ", description: "reals" },
      { latex: "\\mathbb{C}", preview: "ℂ", description: "complex" },
    ],
  },
  {
    name: "Brackets",
    symbols: [
      { latex: "\\langle", preview: "⟨", description: "left angle" },
      { latex: "\\rangle", preview: "⟩", description: "right angle" },
      { latex: "\\lfloor", preview: "⌊", description: "left floor" },
      { latex: "\\rfloor", preview: "⌋", description: "right floor" },
      { latex: "\\lceil", preview: "⌈", description: "left ceiling" },
      { latex: "\\rceil", preview: "⌉", description: "right ceiling" },
      { latex: "\\{", preview: "{", description: "left brace" },
      { latex: "\\}", preview: "}", description: "right brace" },
      { latex: "\\|", preview: "‖", description: "double vertical" },
      { latex: "\\lvert", preview: "|", description: "left vertical" },
      { latex: "\\rvert", preview: "|", description: "right vertical" },
    ],
  },
  {
    name: "Misc",
    symbols: [
      { latex: "\\hbar", preview: "ℏ", description: "h-bar" },
      { latex: "\\ell", preview: "ℓ", description: "script l" },
      { latex: "\\Re", preview: "ℜ", description: "real part" },
      { latex: "\\Im", preview: "ℑ", description: "imaginary part" },
      { latex: "\\aleph", preview: "ℵ", description: "aleph" },
      { latex: "\\wp", preview: "℘", description: "Weierstrass p" },
      { latex: "\\angle", preview: "∠", description: "angle" },
      { latex: "\\triangle", preview: "△", description: "triangle" },
      { latex: "\\square", preview: "□", description: "square" },
      { latex: "\\diamond", preview: "◇", description: "diamond" },
      { latex: "\\clubsuit", preview: "♣", description: "club" },
      { latex: "\\diamondsuit", preview: "♢", description: "diamond suit" },
      { latex: "\\heartsuit", preview: "♡", description: "heart" },
      { latex: "\\spadesuit", preview: "♠", description: "spade" },
      { latex: "\\dagger", preview: "†", description: "dagger" },
      { latex: "\\ddagger", preview: "‡", description: "double dagger" },
    ],
  },
];

export function SymbolPalette({ open, onOpenChange, onInsertSymbol }: SymbolPaletteProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(symbolCategories[0].name);

  const allSymbols = symbolCategories.flatMap((cat) => cat.symbols);
  
  const filteredSymbols = searchQuery
    ? allSymbols.filter(
        (s) =>
          s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.latex.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : symbolCategories.find((c) => c.name === activeCategory)?.symbols || [];

  const handleInsert = (latex: string) => {
    if (onInsertSymbol) {
      onInsertSymbol(latex);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[70vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-2xl">∑</span>
            Symbol Palette
          </DialogTitle>
        </DialogHeader>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search symbols..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Main Content */}
        <div className="flex flex-1 gap-4 min-h-0 mt-4">
          {/* Category Tabs */}
          {!searchQuery && (
            <div className="w-40 border-r pr-2">
              <ScrollArea className="h-full">
                <div className="space-y-1">
                  {symbolCategories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(category.name)}
                      className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                        activeCategory === category.name
                          ? "bg-blue-100 text-blue-700"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}

          {/* Symbol Grid */}
          <ScrollArea className="flex-1">
            <div className="grid grid-cols-8 gap-1 p-1">
              {filteredSymbols.map((symbol, index) => (
                <button
                  key={`${symbol.latex}-${index}`}
                  onClick={() => handleInsert(symbol.latex)}
                  title={`${symbol.description}\n${symbol.latex}`}
                  className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors text-lg"
                >
                  {symbol.preview}
                </button>
              ))}
            </div>
            {filteredSymbols.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                No symbols found
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Footer Info */}
        <div className="border-t pt-3 text-sm text-gray-500">
          Click a symbol to insert its LaTeX code. Hover for description.
        </div>
      </DialogContent>
    </Dialog>
  );
}
