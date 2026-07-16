import React from "react";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";

interface FilterBarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  difficultyFilter: string;
  setDifficultyFilter: (val: string) => void;
  sortBy: "newest" | "oldest" | "rating";
  setSortBy: (val: "newest" | "oldest" | "rating") => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  setSearchQuery,
  difficultyFilter,
  setDifficultyFilter,
  sortBy,
  setSortBy,
}) => {
  return (
    <div className="w-full flex flex-col md:flex-row gap-4 justify-between items-center bg-white border border-line p-4 rounded-[24px] shadow-sm mb-6 animate-fade-in-up">
      {/* Search notes/title */}
      <div className="relative w-full md:max-w-xs">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="text"
          id="search-sketchbook"
          placeholder="Search sketchbook..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-pink-100/30 border border-line rounded-2xl pl-10 pr-4 py-2 text-sm text-ink focus:outline-none focus:ring-4 focus:ring-pink-200 focus:border-pink-500 transition-all font-medium"
        />
      </div>

      {/* Select lists for filters */}
      <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3 items-center">
        {/* Difficulty Select */}
        <div className="relative w-full sm:w-44 flex items-center">
          <SlidersHorizontal className="absolute left-3.5 w-4 h-4 text-muted" />
          <select
            id="filter-difficulty"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="w-full bg-pink-100/30 border border-line rounded-2xl pl-10 pr-3 py-2 text-sm text-ink font-medium focus:outline-none focus:ring-4 focus:ring-pink-200 cursor-pointer appearance-none"
          >
            <option value="All">All Skill Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {/* Sort Select */}
        <div className="relative w-full sm:w-44 flex items-center">
          <ArrowUpDown className="absolute left-3.5 w-4 h-4 text-muted" />
          <select
            id="sort-sketchbook"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full bg-pink-100/30 border border-line rounded-2xl pl-10 pr-3 py-2 text-sm text-ink font-medium focus:outline-none focus:ring-4 focus:ring-pink-200 cursor-pointer appearance-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>
      </div>
    </div>
  );
};
export default FilterBar;
