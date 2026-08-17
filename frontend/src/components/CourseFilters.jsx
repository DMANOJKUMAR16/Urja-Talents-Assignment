import { RotateCcw, SlidersHorizontal } from "lucide-react";

const grades = [
  "All grades",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
];

const subjects = [
  "All subjects",
  "Mathematics",
  "Physics",
  "Biology",
  "English",
  "Chemistry",
  "Computer Science",
  "Science",
  "History",
  "Geography",
];

const CourseFilters = ({ filters, onChange, onReset }) => {
  const updateFilter = (name, value) => {
    onChange({
      ...filters,
      [name]: value,
      page: 1,
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-slate-600" />
          <h2 className="font-semibold text-slate-900">
            Filters
          </h2>
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-900"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-2 block text-xs font-medium text-slate-500">
            Grade
          </label>

          <select
            value={filters.grade}
            onChange={(event) =>
              updateFilter("grade", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            {grades.map((grade) => (
              <option key={grade} value={grade === "All grades" ? "" : grade}>
                {grade}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-500">
            Subject
          </label>

          <select
            value={filters.subject}
            onChange={(event) =>
              updateFilter("subject", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            {subjects.map((subject) => (
              <option
                key={subject}
                value={subject === "All subjects" ? "" : subject}
              >
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-500">
            Price range
          </label>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min="0"
              placeholder="Min ₹"
              value={filters.minPrice}
              onChange={(event) =>
                updateFilter("minPrice", event.target.value)
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />

            <input
              type="number"
              min="0"
              placeholder="Max ₹"
              value={filters.maxPrice}
              onChange={(event) =>
                updateFilter("maxPrice", event.target.value)
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-500">
            Teacher rating
          </label>

          <select
            value={filters.minRating}
            onChange={(event) =>
              updateFilter("minRating", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            <option value="">Any rating</option>
            <option value="4">4.0+</option>
            <option value="4.5">4.5+</option>
            <option value="4.8">4.8+</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default CourseFilters;