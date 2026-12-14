export default function StudentList({ students, onDelete }) {
  if (students.length === 0) return <p>No students yet.</p>;

  return (
    <ul>
      {students.map((s) => (
        <li key={s.id}>
          <span>{s.name} | {s.id} | {s.course}</span>
          <button onClick={() => onDelete(s.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}