import {
  ArrowUpRight,
  BookOpen,
  Star,
  UserRound,
} from "lucide-react";

const CourseCard = ({ course }) => {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg">
      <div className="mb-5 flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <BookOpen size={21} />
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {course.grade}
        </span>
      </div>

      <div className="flex-1">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">
          {course.subject}
        </p>

        <h3 className="text-lg font-bold leading-snug text-slate-900">
          {course.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
          {course.description}
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm text-slate-600">
          <UserRound size={15} className="text-slate-400" />
          <span>{course.teacher_name}</span>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <Star
            size={16}
            className="fill-amber-400 text-amber-400"
          />

          <span className="text-sm font-semibold text-slate-800">
            {course.teacher_rating}
          </span>

          <span className="text-xs text-slate-400">
            teacher rating
          </span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
        <div>
          <p className="text-xs text-slate-400">Course fee</p>
          <p className="mt-0.5 text-xl font-bold text-slate-950">
            ₹{course.price.toLocaleString("en-IN")}
          </p>
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white transition group-hover:bg-indigo-600">
          <ArrowUpRight size={18} />
        </button>
      </div>
    </article>
  );
};

export default CourseCard;