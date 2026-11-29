import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

const FILTERS = ["Todos", "Aprobados", "Reprobados"];

function App() {
  // Estado compartido: vive en el componente padre (Lifting State Up)
  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState("Todos");

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  // Elimina con filter() y se envía como prop
  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  };

  const total = students.length;
  const average =
    total === 0
      ? 0
      : students.reduce((sum, student) => sum + student.grade, 0) / total;

  // Aplica el filtro seleccionado
  const visibleStudents = students.filter((student) => {
    if (filter === "Aprobados") return student.grade >= 70;
    if (filter === "Reprobados") return student.grade < 70;
    return true;
  });

  return (
    <main className="app">
      <header className="app-header">
        <h1>Administrador de Calificaciones</h1>
        <div className="stats">
          <p className="stat">
            <span className="stat-value">{total}</span>
            Total de estudiantes: {total}
          </p>
          <p className="stat">
            <span className="stat-value">{average.toFixed(1)}</span>
            Promedio del grupo: {average.toFixed(1)}
          </p>
        </div>
      </header>

      <div className="layout">
        <StudentForm onAddStudent={addStudent} />

        <section className="panel">
          <div className="filters" role="group" aria-label="Filtrar estudiantes">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                className={filter === name ? "filter active" : "filter"}
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>

          <StudentList
            students={visibleStudents}
            totalRegistered={total}
            onDelete={deleteStudent}
          />
        </section>
      </div>
    </main>
  );
}

export default App;
