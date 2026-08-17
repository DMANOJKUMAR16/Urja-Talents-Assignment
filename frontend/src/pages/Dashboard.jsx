import { useEffect, useState } from "react";
import {
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
} from "lucide-react";

import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";
import CourseFilters from "../components/CourseFilters";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const initialFilters = {
  search: "",
  grade: "",
  subject: "",
  minPrice: "",
  maxPrice: "",
  minRating: "",
  sort: "default",
  page: 1,
};

const Dashboard = () => {
  const { user } = useAuth();

  const [filters, setFilters] = useState(initialFilters);
  const [courses, setCourses] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError("");

        const params = Object.fromEntries(
          Object.entries(filters).filter(
            ([, value]) => value !== ""
          )
        );

        const response = await api.get("/courses", {
          params,
        });

        setCourses(response.data.courses);
        setPagination(response.data.pagination);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load courses."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [filters]);

  const handleSearch = (event) => {
    setFilters((current) => ({
      ...current,
      search: event.target.value,
      page: 1,
    }));
  };

  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const changePage = (page) => {
    if (!pagination) return;

    if (page < 1 || page > pagination.totalPages) {
      return;
    }

    setFilters((current) => ({
      ...current,
      page,
    }));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-8 text-white shadow-xl sm:px-10 sm:py-10">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-indigo-200">
              <Sparkles size={14} />
              Parent learning hub
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Good to see you, {user?.name?.split(" ")[0]}.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Find courses that match your child's grade, subject,
              budget, and learning needs.
            </p>

            <div className="mt-7 flex max-w-2xl items-center gap-3 rounded-2xl bg-white p-2 shadow-lg">
              <Search
                size={20}
                className="ml-3 shrink-0 text-slate-400"
              />

              <input
                type="text"
                value={filters.search}
                onChange={handleSearch}
                placeholder="Search by course name or subject..."
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </section>

        {/* Course section */}
        <section className="mt-8">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-indigo-600">
                Explore courses
              </p>

              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
                Find the right fit
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Use the filters to narrow down your options.
              </p>
            </div>

            {pagination && (
              <p className="text-sm text-slate-500">
                {pagination.total}{" "}
                {pagination.total === 1 ? "course" : "courses"} found
              </p>
            )}
          </div>

          <CourseFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={resetFilters}
          />

          <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h3 className="text-lg font-semibold text-slate-900">
              Available courses
            </h3>

            <div className="flex items-center gap-2">
              <ArrowDownUp size={16} className="text-slate-400" />

              <select
                value={filters.sort}
                onChange={(event) =>
                  setFilters((current) => ({
                    ...current,
                    sort: event.target.value,
                    page: 1,
                  }))
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500"
              >
                <option value="default">Recommended</option>
                <option value="price_asc">Price: Low to high</option>
                <option value="price_desc">Price: High to low</option>
                <option value="rating_desc">Highest rated</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ))}
            </div>
          ) : courses.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                <Search size={20} className="text-slate-500" />
              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                No courses found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Try changing your search or removing one of the
                filters to see more courses.
              </p>

              <button
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Clear filters
              </button>
            </div>
          )}

          {pagination && pagination.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => changePage(pagination.page - 1)}
                disabled={!pagination.hasPreviousPage}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
              </button>

              {Array.from(
                { length: pagination.totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  onClick={() => changePage(page)}
                  className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
                    page === pagination.page
                      ? "bg-slate-950 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => changePage(pagination.page + 1)}
                disabled={!pagination.hasNextPage}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;