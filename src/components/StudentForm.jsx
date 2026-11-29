import { useState } from "react";

const COURSES = ["React", "JavaScript", "HTML/CSS"];

function StudentForm(props) {
  // Estado de los campos del formulario
  const [name, setName] = useState("");
  const [course, setCourse] = useState(COURSES[0]);
  const [grade, setGrade] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (name.trim() === "") {
      setError("El nombre del estudiante no puede estar vacío.");
      return;
    }

    const numericGrade = Number(grade);
    if (grade === "" || Number.isNaN(numericGrade) || numericGrade < 0 || numericGrade > 100) {
      setError("La calificación debe ser un número entre 0 y 100.");
      return;
    }

    props.onAddStudent({
      id: Date.now(),
      name: name.trim(),
      course: course,
      grade: numericGrade,
    });

    // Limpiar campos después de agregar
    setName("");
    setCourse(COURSES[0]);
    setGrade("");
    setError("");
  };

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      <h2>Nuevo estudiante</h2>

      <label htmlFor="name">Nombre del estudiante</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ana"
      />

      <label htmlFor="course">Curso</label>
      <select
        id="course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      >
        {COURSES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <label htmlFor="grade">Calificación</label>
      <input
        id="grade"
        type="number"
        min="0"
        max="100"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
        placeholder="0 – 100"
      />

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary">
        Agregar estudiante
      </button>
    </form>
  );
}

export default StudentForm;
