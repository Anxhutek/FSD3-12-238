// On a phone only 3 columns are shown, other details come below the name
const StudentTable = ({ students, onEdit, onDelete }) => (
  <table className="w-full table-fixed border-collapse text-left">
    <thead>
      <tr className="h-14 border-b-2 border-rule text-ink-soft">
        <th scope="col" className="w-13 border-r-2 border-margin text-center font-semibold">
          No.
        </th>
        <th scope="col" className="px-3 font-semibold">Student</th>
        <th scope="col" className="hidden w-40 px-3 font-semibold md:table-cell">Roll number</th>
        <th scope="col" className="hidden w-36 px-3 font-semibold md:table-cell">Course</th>
        <th scope="col" className="hidden w-24 px-3 font-semibold md:table-cell">Semester</th>
        <th scope="col" className="w-20 md:w-36">
          <span className="sr-only">Actions</span>
        </th>
      </tr>
    </thead>
    <tbody>
      {students.map((s, i) => (
        <tr key={s._id} className="border-b border-rule">
          <td className="border-r-2 border-margin text-center text-ink-soft tabular-nums">
            {i + 1}
          </td>
          <td className="px-3 py-2">
            <p className="text-lg leading-snug font-semibold wrap-break-word">{s.name}</p>
            <p className="text-ink-soft tabular-nums md:hidden">{s.rollNo}</p>
            <p className="text-ink-soft md:hidden">
              {s.course}, semester {s.semester}
            </p>
            <p className="truncate text-ink-soft">{s.email}</p>
          </td>
          <td className="hidden px-3 wrap-break-word tabular-nums md:table-cell">{s.rollNo}</td>
          <td className="hidden px-3 md:table-cell">{s.course}</td>
          <td className="hidden px-3 tabular-nums md:table-cell">{s.semester}</td>
          <td className="pr-2">
            <div className="flex flex-col items-end md:flex-row md:justify-end">
              <button
                type="button"
                onClick={() => onEdit(s)}
                aria-label={`Edit ${s.name}`}
                className="min-h-11 px-2 font-semibold underline-offset-4 hover:underline"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(s)}
                aria-label={`Delete ${s.name}`}
                className="min-h-11 px-2 font-semibold text-cloth underline-offset-4 hover:underline"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default StudentTable;
