import { COURSES } from "../courses.js";

// Buttons show the number of students in each course and filter the list also
const CourseFilter = ({ students, selected, onSelect }) => {
  const counts = COURSES.map((name) => ({
    name,
    count: students.filter((s) => s.course === name).length,
  })).filter((c) => c.count > 0 || c.name === selected);

  const options = [{ name: "All", count: students.length }, ...counts];

  return (
    <div role="group" aria-label="Filter by course" className="flex flex-wrap gap-2">
      {options.map(({ name, count }) => (
        <button
          key={name}
          type="button"
          aria-pressed={selected === name}
          onClick={() => onSelect(name)}
          className="min-h-11 rounded-sm border border-rule bg-white px-3 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
        >
          {name} <strong className="ml-1 font-semibold tabular-nums">{count}</strong>
        </button>
      ))}
    </div>
  );
};

export default CourseFilter;
