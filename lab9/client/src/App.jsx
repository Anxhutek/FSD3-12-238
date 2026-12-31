import { useEffect, useState } from "react";
import CourseFilter from "./components/CourseFilter.jsx";
import DeleteDialog from "./components/DeleteDialog.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentTable from "./components/StudentTable.jsx";
import * as api from "./services/studentService.js";

const byRollNo = (a, b) => a.rollNo.localeCompare(b.rollNo);

const App = () => {
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [loadError, setLoadError] = useState("");

  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All");

  const [form, setForm] = useState(null); // { student } when the form is open
  const [toDelete, setToDelete] = useState(null);
  const [notice, setNotice] = useState("");

  const load = async () => {
    setStatus("loading");
    try {
      setStudents(await api.getStudents());
      setStatus("ready");
    } catch (err) {
      setLoadError(err.message);
      setStatus("error");
    }
  };

  useEffect(() => {
    load();
  }, []);

  // hide the notice after 4 seconds
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleSave = async (values) => {
    if (form.student) {
      const updated = await api.updateStudent(form.student._id, values);
      setStudents((old) => old.map((s) => (s._id === updated._id ? updated : s)).sort(byRollNo));
      setNotice(`Saved changes to ${updated.name}`);
    } else {
      const added = await api.addStudent(values);
      setStudents((old) => [...old, added].sort(byRollNo));
      setNotice(`Added ${added.name}`);
    }
    setForm(null);
  };

  const handleDelete = async (student) => {
    await api.deleteStudent(student._id);
    setStudents((old) => old.filter((s) => s._id !== student._id));
    setNotice(`Deleted ${student.name}`);
    setToDelete(null);
  };

  const text = search.trim().toLowerCase();
  const visible = students.filter(
    (s) =>
      (course === "All" || s.course === course) &&
      [s.name, s.rollNo, s.email].some((value) => value.toLowerCase().includes(text))
  );

  const clearFilters = () => {
    setSearch("");
    setCourse("All");
  };

  return (
    <div className="flex min-h-svh flex-col">
      <header className="bg-cloth text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-5">
          <h1 className="text-2xl leading-tight font-semibold sm:text-3xl">
            Student Management System
          </h1>
          <button
            type="button"
            onClick={() => setForm({ student: null })}
            className="btn bg-white text-cloth focus-visible:outline-white"
          >
            Add student
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6">
        {status === "ready" && students.length > 0 && (
          <div className="mb-5 grid gap-4">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search students"
              placeholder="Search by name, roll number or email"
              className="min-h-12 w-full rounded-sm border border-rule bg-white px-3 text-lg placeholder:text-ink-soft"
            />
            <CourseFilter students={students} selected={course} onSelect={setCourse} />
          </div>
        )}

        <section aria-label="Student register" className="flex flex-1 flex-col bg-white">
          {status === "loading" && <p className="p-8 text-center text-lg">Loading students...</p>}

          {status === "error" && (
            <div role="alert" className="p-8 text-center text-lg">
              <p>{loadError}</p>
              <button type="button" onClick={load} className="btn mt-4 bg-ink text-white">
                Try again
              </button>
            </div>
          )}

          {status === "ready" && visible.length > 0 && (
            <StudentTable
              students={visible}
              onEdit={(student) => setForm({ student })}
              onDelete={setToDelete}
            />
          )}

          {status === "ready" && visible.length === 0 && (
            <div className="p-8 text-center text-lg">
              {students.length === 0 ? (
                <p>The register is empty. Add the first student to start.</p>
              ) : (
                <>
                  <p>No student matches this search.</p>
                  <button type="button" onClick={clearFilters} className="btn mt-4 border border-ink">
                    Show all students
                  </button>
                </>
              )}
            </div>
          )}

          <div aria-hidden="true" className="blank-lines min-h-28 flex-1" />
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-4 pb-6 text-ink-soft">
        FSD Workshop-I project by Anshu Kumar Verma, roll number 2500320100238
      </footer>

      <p
        role="status"
        className="fixed inset-x-4 bottom-6 mx-auto w-fit rounded-sm bg-ink px-5 py-3 text-lg text-white empty:hidden"
      >
        {notice}
      </p>

      {form && (
        <StudentForm student={form.student} onSave={handleSave} onClose={() => setForm(null)} />
      )}
      {toDelete && (
        <DeleteDialog
          student={toDelete}
          onDelete={handleDelete}
          onClose={() => setToDelete(null)}
        />
      )}
    </div>
  );
};

export default App;
