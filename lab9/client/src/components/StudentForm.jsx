import { useState } from "react";
import Dialog from "./Dialog.jsx";
import { COURSES, SEMESTERS } from "../courses.js";

const EMPTY = { name: "", rollNo: "", email: "", course: "", semester: "" };

const Field = ({ label, name, error, children }) => (
  <div>
    <label htmlFor={name} className="font-semibold">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${name}-error`} className="mt-1 text-cloth">
        {error}
      </p>
    )}
  </div>
);

// One form for both add and edit: "student" is null when adding
const StudentForm = ({ student, onSave, onClose }) => {
  const [values, setValues] = useState(student ?? EMPTY);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((old) => ({ ...old, [name]: value }));
    setErrors((old) => ({ ...old, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      await onSave(values);
    } catch (err) {
      // rules are checked on the server, here we only show the messages
      const fields = err.fields ?? {};
      setErrors(fields);
      if (Object.keys(fields).length === 0) setMessage(err.message);
      setSaving(false);
    }
  };

  const inputProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    className: "field",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const action = student ? "Save changes" : "Add student";

  return (
    <Dialog title={student ? "Edit student" : "Add student"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="mt-5 grid gap-5">
        <Field label="Name" name="name" error={errors.name}>
          <input {...inputProps("name")} autoFocus autoComplete="off" />
        </Field>
        <Field label="Roll number" name="rollNo" error={errors.rollNo}>
          <input {...inputProps("rollNo")} autoComplete="off" />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <input {...inputProps("email")} type="email" autoComplete="off" />
        </Field>
        <div className="grid grid-cols-2 gap-5">
          <Field label="Course" name="course" error={errors.course}>
            <select {...inputProps("course")}>
              <option value="">Choose</option>
              {COURSES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Semester" name="semester" error={errors.semester}>
            <select {...inputProps("semester")}>
              <option value="">Choose</option>
              {SEMESTERS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
        </div>

        {message && (
          <p role="alert" className="text-cloth">
            {message}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="btn border border-ink">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="btn bg-ink text-white">
            {saving ? "Saving..." : action}
          </button>
        </div>
      </form>
    </Dialog>
  );
};

export default StudentForm;
