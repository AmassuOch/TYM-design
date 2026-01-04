import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Search } from "lucide-react";

interface TypstSymbolPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInsertSymbol?: (typst: string) => void;
}

interface SymbolCategory {
  name: string;
  symbols: { typst: string; preview: string; description: string }[];
}

// Typst symbol categories - using Typst math syntax
const symbolCategories: SymbolCategory[] = [
  {
    name: "Greek Letters",
    symbols: [
      { typst: "alpha", preview: "α", description: "alpha" },
      { typst: "beta", preview: "β", description: "beta" },
      { typst: "gamma", preview: "γ", description: "gamma" },
      { typst: "delta", preview: "δ", description: "delta" },
      { typst: "epsilon", preview: "ε", description: "epsilon" },
      { typst: "zeta", preview: "ζ", description: "zeta" },
      { typst: "eta", preview: "η", description: "eta" },
      { typst: "theta", preview: "θ", description: "theta" },
      { typst: "iota", preview: "ι", description: "iota" },
      { typst: "kappa", preview: "κ", description: "kappa" },
      { typst: "lambda", preview: "λ", description: "lambda" },
      { typst: "mu", preview: "μ", description: "mu" },
      { typst: "nu", preview: "ν", description: "nu" },
      { typst: "xi", preview: "ξ", description: "xi" },
      { typst: "pi", preview: "π", description: "pi" },
      { typst: "rho", preview: "ρ", description: "rho" },
      { typst: "sigma", preview: "σ", description: "sigma" },
      { typst: "tau", preview: "τ", description: "tau" },
      { typst: "upsilon", preview: "υ", description: "upsilon" },
      { typst: "phi", preview: "φ", description: "phi" },
      { typst: "chi", preview: "χ", description: "chi" },
      { typst: "psi", preview: "ψ", description: "psi" },
      { typst: "omega", preview: "ω", description: "omega" },
      { typst: "Gamma", preview: "Γ", description: "Gamma" },
      { typst: "Delta", preview: "Δ", description: "Delta" },
      { typst: "Theta", preview: "Θ", description: "Theta" },
      { typst: "Lambda", preview: "Λ", description: "Lambda" },
      { typst: "Xi", preview: "Ξ", description: "Xi" },
      { typst: "Pi", preview: "Π", description: "Pi" },
      { typst: "Sigma", preview: "Σ", description: "Sigma" },
      { typst: "Phi", preview: "Φ", description: "Phi" },
      { typst: "Psi", preview: "Ψ", description: "Psi" },
      { typst: "Omega", preview: "Ω", description: "Omega" },
    ],
  },
  {
    name: "Operators",
    symbols: [
      { typst: "plus.minus", preview: "±", description: "plus-minus" },
      { typst: "minus.plus", preview: "∓", description: "minus-plus" },
      { typst: "times", preview: "×", description: "times" },
      { typst: "div", preview: "÷", description: "division" },
      { typst: "dot", preview: "·", description: "center dot" },
      { typst: "ast", preview: "∗", description: "asterisk" },
      { typst: "star", preview: "⋆", description: "star" },
      { typst: "compose", preview: "∘", description: "composition" },
      { typst: "bullet", preview: "•", description: "bullet" },
      { typst: "plus.circle", preview: "⊕", description: "circle plus" },
      { typst: "minus.circle", preview: "⊖", description: "circle minus" },
      { typst: "times.circle", preview: "⊗", description: "circle times" },
      { typst: "div.circle", preview: "⊘", description: "circle slash" },
      { typst: "dot.circle", preview: "⊙", description: "circle dot" },
      { typst: "and", preview: "∧", description: "logical and" },
      { typst: "or", preview: "∨", description: "logical or" },
      { typst: "sect", preview: "∩", description: "intersection" },
      { typst: "union", preview: "∪", description: "union" },
    ],
  },
  {
    name: "Relations",
    symbols: [
      { typst: "lt.eq", preview: "≤", description: "less or equal" },
      { typst: "gt.eq", preview: "≥", description: "greater or equal" },
      { typst: "eq.not", preview: "≠", description: "not equal" },
      { typst: "tilde", preview: "∼", description: "similar" },
      { typst: "approx", preview: "≈", description: "approximately" },
      { typst: "equiv", preview: "≡", description: "equivalent" },
      { typst: "tilde.equiv", preview: "≅", description: "congruent" },
      { typst: "prop", preview: "∝", description: "proportional" },
      { typst: "subset", preview: "⊂", description: "subset" },
      { typst: "supset", preview: "⊃", description: "superset" },
      { typst: "subset.eq", preview: "⊆", description: "subset or equal" },
      { typst: "supset.eq", preview: "⊇", description: "superset or equal" },
      { typst: "in", preview: "∈", description: "element of" },
      { typst: "in.not", preview: "∉", description: "not element of" },
      { typst: "in.rev", preview: "∋", description: "contains" },
      { typst: "parallel", preview: "∥", description: "parallel" },
      { typst: "perp", preview: "⊥", description: "perpendicular" },
    ],
  },
  {
    name: "Arrows",
    symbols: [
      { typst: "arrow.l", preview: "←", description: "left arrow" },
      { typst: "arrow.r", preview: "→", description: "right arrow" },
      { typst: "arrow.l.r", preview: "↔", description: "left-right arrow" },
      { typst: "arrow.l.double", preview: "⇐", description: "double left arrow" },
      { typst: "arrow.r.double", preview: "⇒", description: "double right arrow" },
      { typst: "arrow.l.r.double", preview: "⇔", description: "double left-right" },
      { typst: "arrow.t", preview: "↑", description: "up arrow" },
      { typst: "arrow.b", preview: "↓", description: "down arrow" },
      { typst: "arrow.t.b", preview: "↕", description: "up-down arrow" },
      { typst: "arrow.r.bar", preview: "↦", description: "maps to" },
      { typst: "arrow.r.hook", preview: "↪", description: "hook right arrow" },
      { typst: "arrow.l.hook", preview: "↩", description: "hook left arrow" },
      { typst: "arrow.tr", preview: "↗", description: "northeast arrow" },
      { typst: "arrow.br", preview: "↘", description: "southeast arrow" },
      { typst: "arrow.bl", preview: "↙", description: "southwest arrow" },
      { typst: "arrow.tl", preview: "↖", description: "northwest arrow" },
      { typst: "arrow.r.long", preview: "⟶", description: "long right arrow" },
      { typst: "arrow.l.long", preview: "⟵", description: "long left arrow" },
    ],
  },
  {
    name: "Calculus",
    symbols: [
      { typst: "integral", preview: "∫", description: "integral" },
      { typst: "integral.double", preview: "∬", description: "double integral" },
      { typst: "integral.triple", preview: "∭", description: "triple integral" },
      { typst: "integral.cont", preview: "∮", description: "contour integral" },
      { typst: "sum", preview: "∑", description: "summation" },
      { typst: "product", preview: "∏", description: "product" },
      { typst: "coproduct", preview: "∐", description: "coproduct" },
      { typst: "diff", preview: "∂", description: "partial" },
      { typst: "nabla", preview: "∇", description: "nabla/del" },
      { typst: "infinity", preview: "∞", description: "infinity" },
      { typst: "lim", preview: "lim", description: "limit" },
      { typst: "dif", preview: "d", description: "differential d" },
    ],
  },
  {
    name: "Functions",
    symbols: [
      { typst: "sin", preview: "sin", description: "sine" },
      { typst: "cos", preview: "cos", description: "cosine" },
      { typst: "tan", preview: "tan", description: "tangent" },
      { typst: "cot", preview: "cot", description: "cotangent" },
      { typst: "sec", preview: "sec", description: "secant" },
      { typst: "csc", preview: "csc", description: "cosecant" },
      { typst: "arcsin", preview: "arcsin", description: "arc sine" },
      { typst: "arccos", preview: "arccos", description: "arc cosine" },
      { typst: "arctan", preview: "arctan", description: "arc tangent" },
      { typst: "sinh", preview: "sinh", description: "hyperbolic sine" },
      { typst: "cosh", preview: "cosh", description: "hyperbolic cosine" },
      { typst: "tanh", preview: "tanh", description: "hyperbolic tangent" },
      { typst: "exp", preview: "exp", description: "exponential" },
      { typst: "log", preview: "log", description: "logarithm" },
      { typst: "ln", preview: "ln", description: "natural log" },
      { typst: "det", preview: "det", description: "determinant" },
      { typst: "dim", preview: "dim", description: "dimension" },
      { typst: "max", preview: "max", description: "maximum" },
      { typst: "min", preview: "min", description: "minimum" },
    ],
  },
  {
    name: "Sets & Logic",
    symbols: [
      { typst: "forall", preview: "∀", description: "for all" },
      { typst: "exists", preview: "∃", description: "exists" },
      { typst: "exists.not", preview: "∄", description: "not exists" },
      { typst: "emptyset", preview: "∅", description: "empty set" },
      { typst: "nothing", preview: "⌀", description: "empty set variant" },
      { typst: "not", preview: "¬", description: "negation" },
      { typst: "and", preview: "∧", description: "logical and" },
      { typst: "or", preview: "∨", description: "logical or" },
      { typst: "NN", preview: "ℕ", description: "natural numbers" },
      { typst: "ZZ", preview: "ℤ", description: "integers" },
      { typst: "QQ", preview: "ℚ", description: "rationals" },
      { typst: "RR", preview: "ℝ", description: "reals" },
      { typst: "CC", preview: "ℂ", description: "complex" },
      { typst: "therefore", preview: "∴", description: "therefore" },
      { typst: "because", preview: "∵", description: "because" },
    ],
  },
  {
    name: "Brackets",
    symbols: [
      { typst: "angle.l", preview: "⟨", description: "left angle" },
      { typst: "angle.r", preview: "⟩", description: "right angle" },
      { typst: "floor.l", preview: "⌊", description: "left floor" },
      { typst: "floor.r", preview: "⌋", description: "right floor" },
      { typst: "ceil.l", preview: "⌈", description: "left ceiling" },
      { typst: "ceil.r", preview: "⌉", description: "right ceiling" },
      { typst: "{", preview: "{", description: "left brace" },
      { typst: "}", preview: "}", description: "right brace" },
      { typst: "norm", preview: "‖", description: "double vertical" },
      { typst: "abs", preview: "|", description: "vertical bar" },
    ],
  },
  {
    name: "Structures",
    symbols: [
      { typst: "frac(a, b)", preview: "a/b", description: "fraction" },
      { typst: "sqrt(x)", preview: "√x", description: "square root" },
      { typst: "root(n, x)", preview: "ⁿ√x", description: "nth root" },
      { typst: "x^2", preview: "x²", description: "superscript" },
      { typst: "x_i", preview: "xᵢ", description: "subscript" },
      { typst: "vec(x)", preview: "x⃗", description: "vector" },
      { typst: "hat(x)", preview: "x̂", description: "hat" },
      { typst: "tilde(x)", preview: "x̃", description: "tilde" },
      { typst: "overline(x)", preview: "x̄", description: "overline" },
      { typst: "underline(x)", preview: "x̲", description: "underline" },
      { typst: "dot(x)", preview: "ẋ", description: "dot above" },
      { typst: "ddot(x)", preview: "ẍ", description: "double dot" },
      { typst: "binom(n, k)", preview: "(n k)", description: "binomial" },
      { typst: "cases(...)", preview: "cases", description: "cases" },
      { typst: "mat(...)", preview: "matrix", description: "matrix" },
    ],
  },
  {
    name: "Misc",
    symbols: [
      { typst: "planck.reduce", preview: "ℏ", description: "h-bar" },
      { typst: "ell", preview: "ℓ", description: "script l" },
      { typst: "Re", preview: "ℜ", description: "real part" },
      { typst: "Im", preview: "ℑ", description: "imaginary part" },
      { typst: "aleph", preview: "ℵ", description: "aleph" },
      { typst: "wp", preview: "℘", description: "Weierstrass p" },
      { typst: "angle", preview: "∠", description: "angle" },
      { typst: "triangle", preview: "△", description: "triangle" },
      { typst: "square", preview: "□", description: "square" },
      { typst: "diamond", preview: "◇", description: "diamond" },
      { typst: "club", preview: "♣", description: "club" },
      { typst: "diamond.stroked", preview: "♢", description: "diamond suit" },
      { typst: "heart", preview: "♡", description: "heart" },
      { typst: "spade", preview: "♠", description: "spade" },
      { typst: "dagger", preview: "†", description: "dagger" },
      { typst: "dagger.double", preview: "‡", description: "double dagger" },
      { typst: "dots", preview: "…", description: "ellipsis" },
      { typst: "dots.v", preview: "⋮", description: "vertical dots" },
      { typst: "dots.c", preview: "⋯", description: "center dots" },
      { typst: "dots.down", preview: "⋱", description: "diagonal dots" },
    ],
  },
];

export function TypstSymbolPalette({ open, onOpenChange, onInsertSymbol }: TypstSymbolPaletteProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(symbolCategories[0].name);

  const allSymbols = symbolCategories.flatMap((cat) => cat.symbols);
  
  const filteredSymbols = searchQuery
    ? allSymbols.filter(
        (s) =>
          s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.typst.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : symbolCategories.find((c) => c.name === activeCategory)?.symbols || [];

  const handleInsert = (typst: string) => {
    if (onInsertSymbol) {
      onInsertSymbol(typst);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[70vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-2xl">∑</span>
            Typst Symbol Palette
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
                  key={`${symbol.typst}-${index}`}
                  onClick={() => handleInsert(symbol.typst)}
                  title={`${symbol.description}\nTypst: ${symbol.typst}`}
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
          Click a symbol to insert its Typst code. Hover for description.
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { symbolCategories };
