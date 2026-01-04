import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  FolderOpen, 
  Clock, 
  Star, 
  Archive,
  Tag,
  Grid3X3,
  List,
  Plus,
  Trash2,
  Copy,
  Edit,
  MoreHorizontal
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface LibraryBrowserProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectFormula?: (typst: string) => void;
}

interface FormulaItem {
  id: string;
  typst: string;
  preview: string;
  tags: string[];
  createdAt: Date;
  category: "history" | "archive" | "favorites";
}

// Sample Typst formulas
const sampleFormulas: FormulaItem[] = [
  {
    id: "1",
    typst: "E = m c^2",
    preview: "E = mc²",
    tags: ["physics", "einstein"],
    createdAt: new Date("2025-01-04"),
    category: "history",
  },
  {
    id: "2",
    typst: "integral_0^infinity e^(-x^2) dif x = sqrt(pi)/2",
    preview: "∫₀^∞ e^(-x²) dx",
    tags: ["calculus", "integral"],
    createdAt: new Date("2025-01-03"),
    category: "history",
  },
  {
    id: "3",
    typst: "sum_(n=1)^infinity 1/n^2 = pi^2/6",
    preview: "∑ 1/n² = π²/6",
    tags: ["series", "euler"],
    createdAt: new Date("2025-01-02"),
    category: "favorites",
  },
  {
    id: "4",
    typst: "nabla times vec(E) = -diff vec(B) / diff t",
    preview: "∇×E = -∂B/∂t",
    tags: ["maxwell", "electromagnetism"],
    createdAt: new Date("2025-01-01"),
    category: "archive",
  },
  {
    id: "5",
    typst: "R_(mu nu) - 1/2 g_(mu nu) R = 8 pi G T_(mu nu)",
    preview: "Rμν - ½gμνR = 8πGTμν",
    tags: ["relativity", "einstein"],
    createdAt: new Date("2024-12-30"),
    category: "favorites",
  },
  {
    id: "6",
    typst: "i planck.reduce diff/(diff t) Psi = hat(H) Psi",
    preview: "iℏ∂Ψ/∂t = ĤΨ",
    tags: ["quantum", "schrodinger"],
    createdAt: new Date("2024-12-28"),
    category: "archive",
  },
  {
    id: "7",
    typst: "a^2 + b^2 = c^2",
    preview: "a² + b² = c²",
    tags: ["geometry", "pythagorean"],
    createdAt: new Date("2024-12-25"),
    category: "favorites",
  },
  {
    id: "8",
    typst: "lim_(x -> 0) sin(x)/x = 1",
    preview: "lim sin(x)/x = 1",
    tags: ["calculus", "limits"],
    createdAt: new Date("2024-12-20"),
    category: "history",
  },
];

export function LibraryBrowser({ open, onOpenChange, onSelectFormula }: LibraryBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeTab, setActiveTab] = useState("history");
  const [selectedFormula, setSelectedFormula] = useState<FormulaItem | null>(null);

  const filteredFormulas = sampleFormulas.filter((formula) => {
    const matchesSearch =
      formula.typst.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && formula.category === activeTab;
  });

  const handleSelectFormula = (formula: FormulaItem) => {
    setSelectedFormula(formula);
    if (onSelectFormula) {
      onSelectFormula(formula.typst);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-blue-600" />
            Formula Library
          </DialogTitle>
        </DialogHeader>

        {/* Toolbar */}
        <div className="flex items-center gap-4 pb-4 border-b">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search formulas or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-1 border rounded p-1">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
          <Button size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            New Collection
          </Button>
        </div>

        {/* Main Content */}
        <div className="flex flex-1 gap-4 min-h-0">
          {/* Sidebar */}
          <div className="w-48 border-r pr-4">
            <nav className="space-y-1">
              {[
                { id: "all", label: "All Formulas", icon: FolderOpen },
                { id: "history", label: "History", icon: Clock },
                { id: "favorites", label: "Favorites", icon: Star },
                { id: "archive", label: "Archive", icon: Archive },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded text-sm transition-colors ${
                    activeTab === item.id
                      ? "bg-blue-100 text-blue-700"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Tags</h3>
              <div className="space-y-1">
                {["physics", "calculus", "series", "quantum"].map((tag) => (
                  <button
                    key={tag}
                    className="w-full flex items-center gap-2 px-3 py-1 rounded text-sm hover:bg-gray-100 text-gray-600"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Formula Grid/List */}
          <ScrollArea className="flex-1">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-3 gap-4 p-1">
                {filteredFormulas.map((formula) => (
                  <div
                    key={formula.id}
                    onClick={() => handleSelectFormula(formula)}
                    className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                      selectedFormula?.id === formula.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="bg-gray-50 rounded p-3 mb-3 text-center min-h-[60px] flex items-center justify-center">
                      <span className="font-mono text-sm">{formula.preview}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {formula.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Typst
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Star className="w-4 h-4 mr-2" />
                            Add to Favorites
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2 p-1">
                {filteredFormulas.map((formula) => (
                  <div
                    key={formula.id}
                    onClick={() => handleSelectFormula(formula)}
                    className={`border rounded-lg p-3 cursor-pointer transition-all hover:shadow-sm flex items-center gap-4 ${
                      selectedFormula?.id === formula.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="bg-gray-50 rounded px-4 py-2 min-w-[200px] text-center">
                      <span className="font-mono text-sm">{formula.preview}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-mono text-xs text-gray-500 truncate">
                        {formula.typst}
                      </div>
                      <div className="flex gap-1 mt-1">
                        {formula.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-xs text-gray-400">
                      {formula.createdAt.toLocaleDateString()}
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy Typst
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Star className="w-4 h-4 mr-2" />
                          Add to Favorites
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Footer */}
        <div className="border-t pt-4 flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {filteredFormulas.length} formula(s)
          </span>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              disabled={!selectedFormula}
              onClick={() => {
                if (selectedFormula && onSelectFormula) {
                  onSelectFormula(selectedFormula.typst);
                }
                onOpenChange(false);
              }}
            >
              Insert Selected
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
