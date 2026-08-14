import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SearchBar } from "@/components/ui/search-bar";
import { ArrowUpDown, SlidersHorizontal } from "lucide-react";
import type { DifficultyLevel } from "@placeprep/shared";
import type { QuestionSortBy } from "@/hooks/use-question-filters";

interface QuestionFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedDifficulties: DifficultyLevel[];
  onToggleDifficulty: (difficulty: DifficultyLevel) => void;
  selectedSubjects: string[];
  onToggleSubject: (subject: string) => void;
  availableSubjects: string[];
  selectedTopics: string[];
  onToggleTopic: (topic: string) => void;
  availableTopics: string[];
  sortBy: QuestionSortBy;
  onSortChange: (sort: QuestionSortBy) => void;
  sourcePdfId: string | null;
  onSourcePdfChange: (id: string | null) => void;
  sourcePdfOptions: { id: string; label: string }[];
}

const DIFFICULTIES: DifficultyLevel[] = ["easy", "medium", "hard"];

const SORT_LABEL: Record<QuestionSortBy, string> = {
  recent: "Recently added",
  difficulty: "Difficulty (easy → hard)",
  "most-attempted": "Most attempted",
  accuracy: "Highest accuracy",
};

export function QuestionFilters({
  search,
  onSearchChange,
  selectedDifficulties,
  onToggleDifficulty,
  selectedSubjects,
  onToggleSubject,
  availableSubjects,
  selectedTopics,
  onToggleTopic,
  availableTopics,
  sortBy,
  onSortChange,
  sourcePdfId,
  onSourcePdfChange,
  sourcePdfOptions,
}: QuestionFiltersProps) {
  const activeFilterCount =
    selectedDifficulties.length + selectedSubjects.length + selectedTopics.length + (sourcePdfId ? 1 : 0);

  return (
    <div className="flex flex-col gap-3 rounded-[0.75rem] border border-border-subtle bg-surface/55 p-3 sm:p-3.5">
      <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
        <SearchBar
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by question, topic, or keyword..."
          containerClassName="min-w-0 flex-1"
        />

        <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="md" className="w-full sm:w-auto">
                <ArrowUpDown className="size-4" />
                <span className="hidden sm:inline">{SORT_LABEL[sortBy]}</span>
                <span className="sm:hidden">Sort</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Sort questions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {(Object.keys(SORT_LABEL) as QuestionSortBy[]).map((option) => (
                <DropdownMenuItem key={option} onClick={() => onSortChange(option)}>
                  {SORT_LABEL[option]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="md" className="w-full sm:w-auto">
                <SlidersHorizontal className="size-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="ml-0.5 flex size-4 items-center justify-center rounded-full bg-accent-600 text-[10px] font-semibold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="max-h-[min(32rem,calc(100vh-8rem))] w-72 overflow-y-auto">
              <DropdownMenuLabel>Difficulty</DropdownMenuLabel>
              {DIFFICULTIES.map((difficulty) => (
                <DropdownMenuCheckboxItem
                  key={difficulty}
                  checked={selectedDifficulties.includes(difficulty)}
                  onSelect={(e) => e.preventDefault()}
                  onCheckedChange={() => onToggleDifficulty(difficulty)}
                  className="capitalize"
                >
                  {difficulty}
                </DropdownMenuCheckboxItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Subject</DropdownMenuLabel>
              {availableSubjects.length > 0 ? availableSubjects.map((subject) => (
                <DropdownMenuCheckboxItem
                  key={subject}
                  checked={selectedSubjects.includes(subject)}
                  onSelect={(e) => e.preventDefault()}
                  onCheckedChange={() => onToggleSubject(subject)}
                >
                  {subject}
                </DropdownMenuCheckboxItem>
              )) : <p className="px-2 py-1 text-xs text-muted-foreground">No subjects available.</p>}
              {availableTopics.length > 0 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Topic</DropdownMenuLabel>
                  {availableTopics.map((topic) => (
                    <DropdownMenuCheckboxItem
                      key={topic}
                      checked={selectedTopics.includes(topic)}
                      onSelect={(e) => e.preventDefault()}
                      onCheckedChange={() => onToggleTopic(topic)}
                    >
                      {topic}
                    </DropdownMenuCheckboxItem>
                  ))}
                </>
              )}
              {sourcePdfOptions.length > 0 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Source PDF</DropdownMenuLabel>
                  {sourcePdfOptions.map((opt) => (
                    <DropdownMenuCheckboxItem
                      key={opt.id}
                      checked={sourcePdfId === opt.id}
                      onSelect={(e) => e.preventDefault()}
                      onCheckedChange={() => onSourcePdfChange(sourcePdfId === opt.id ? null : opt.id)}
                      className="max-w-64 truncate"
                    >
                      {opt.label}
                    </DropdownMenuCheckboxItem>
                  ))}
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-2.5">
          <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Active filters</span>
          {selectedDifficulties.map((difficulty) => <Badge key={difficulty} variant="neutral" className="capitalize">{difficulty}</Badge>)}
          {selectedSubjects.map((subject) => <Badge key={subject} variant="neutral">{subject}</Badge>)}
          {selectedTopics.map((topic) => <Badge key={topic} variant="accent">{topic}</Badge>)}
          {sourcePdfId && <Badge variant="accent">Source PDF</Badge>}
        </div>
      )}
    </div>
  );
}
