import { useState } from "react";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Input } from "./ui/input";
import { 
  Clock, 
  Star, 
  Trash2, 
  Search,
  ChevronDown,
  ChevronRight,
  Calendar,
  MoreHorizontal
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";

interface HistoryItem {
  id: string;
  typst: string;
  preview: string;
  timestamp: Date;
  starred: boolean;
}

interface HistoryPanelProps {
  onSelectFormula?: (typst: string) => void;
}

// Sample Typst history items
const sampleHistory: HistoryItem[] = [
  {
    id: "1",
    typst: "E = m c^2",
    preview: "E = mc²",
    timestamp: new Date("2026-01-04T14:30:00"),
    starred: true,
  },
  {
    id: "2",
    typst: "integral_0^infinity e^(-x^2) dif x = sqrt(pi)/2",
    preview: "∫₀^∞ e^(-x²) dx",
    timestamp: new Date("2026-01-04T13:15:00"),
    starred: false,
  },
  {
    id: "3",
    typst: "sum_(n=1)^infinity 1/n^2 = pi^2/6",
    preview: "∑ 1/n² = π²/6",
    timestamp: new Date("2026-01-04T11:45:00"),
    starred: true,
  },
  {
    id: "4",
    typst: "nabla times vec(E) = -diff vec(B) / diff t",
    preview: "∇×E = -∂B/∂t",
    timestamp: new Date("2026-01-03T16:20:00"),
    starred: false,
  },
  {
    id: "5",
    typst: "R_(mu nu) - 1/2 g_(mu nu) R = 8 pi G T_(mu nu)",
    preview: "Rμν - ½gμνR",
    timestamp: new Date("2026-01-03T10:00:00"),
    starred: false,
  },
  {
    id: "6",
    typst: "i planck.reduce diff/(diff t) Psi = hat(H) Psi",
    preview: "iℏ∂Ψ/∂t = ĤΨ",
    timestamp: new Date("2026-01-02T09:30:00"),
    starred: true,
  },
];

export function HistoryPanel({ onSelectFormula }: HistoryPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [history, setHistory] = useState(sampleHistory);
  const [expandedDays, setExpandedDays] = useState<string[]>(["today"]);

  const filteredHistory = history.filter(
    (item) =>
      item.typst.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleStar = (id: string) => {
    setHistory((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, starred: !item.starred } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const groupByDate = (items: HistoryItem[]) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const groups: { [key: string]: HistoryItem[] } = {
      today: [],
      yesterday: [],
      older: [],
    };

    items.forEach((item) => {
      const itemDate = item.timestamp.toDateString();
      if (itemDate === today.toDateString()) {
        groups.today.push(item);
      } else if (itemDate === yesterday.toDateString()) {
        groups.yesterday.push(item);
      } else {
        groups.older.push(item);
      }
    });

    return groups;
  };

  const groupedHistory = groupByDate(filteredHistory);

  const toggleDay = (day: string) => {
    setExpandedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const renderHistoryItem = (item: HistoryItem) => (
    <div
      key={item.id}
      className="group flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
      onClick={() => onSelectFormula?.(item.typst)}
    >
      <div className="flex-1 min-w-0">
        <div className="font-mono text-sm truncate">{item.preview}</div>
        <div className="text-xs text-gray-400">
          {item.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={(e) => {
            e.stopPropagation();
            toggleStar(item.id);
          }}
        >
          <Star
            className={`w-4 h-4 ${
              item.starred ? "fill-yellow-400 text-yellow-400" : "text-gray-400"
            }`}
          />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(item.typst)}>
              Copy Typst
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-red-600"
              onClick={() => deleteItem(item.id)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );

  const renderDateGroup = (title: string, items: HistoryItem[], key: string) => {
    if (items.length === 0) return null;

    return (
      <Collapsible
        key={key}
        open={expandedDays.includes(key)}
        onOpenChange={() => toggleDay(key)}
      >
        <CollapsibleTrigger className="flex items-center gap-2 w-full p-2 hover:bg-gray-100 rounded">
          {expandedDays.includes(key) ? (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-500" />
          )}
          <Calendar className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium">{title}</span>
          <span className="text-xs text-gray-400 ml-auto">{items.length}</span>
        </CollapsibleTrigger>
        <CollapsibleContent className="pl-4">
          {items.map(renderHistoryItem)}
        </CollapsibleContent>
      </Collapsible>
    );
  };

  return (
    <div className="h-full flex flex-col bg-white border-l">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold">History</h2>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search history..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-8"
          />
        </div>
      </div>

      {/* History List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {/* Starred Section */}
          {filteredHistory.some((item) => item.starred) && (
            <div className="mb-4">
              <div className="flex items-center gap-2 px-2 mb-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium text-gray-600">Starred</span>
              </div>
              {filteredHistory
                .filter((item) => item.starred)
                .map(renderHistoryItem)}
            </div>
          )}

          {/* Date Groups */}
          {renderDateGroup("Today", groupedHistory.today, "today")}
          {renderDateGroup("Yesterday", groupedHistory.yesterday, "yesterday")}
          {renderDateGroup("Older", groupedHistory.older, "older")}

          {filteredHistory.length === 0 && (
            <div className="text-center py-8 text-gray-500 text-sm">
              No history found
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-3 border-t">
        <Button
          variant="outline"
          size="sm"
          className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={() => setHistory([])}
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Clear History
        </Button>
      </div>
    </div>
  );
}
