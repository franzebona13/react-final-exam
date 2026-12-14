import { useState } from "react";

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !id || !course) return alert("Fill in all fields");
    onAdd({ name, id, course });
    setName(""); setId(""); setCourse("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name}
        onChange={(e) => setName(e.target.value)} />
      <input placeholder="Student ID" value={id}
        onChange={(e) => setId(e.target.value)} />
      <input placeholder="Course" value={course}
        onChange={(e) => setCourse(e.target.value)} />
      <button type="submit">Add Student</button>
    </form>
  );
}