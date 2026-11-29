import StudentCard from "./StudentCard";

function StudentList(props) {
  // Renderizado condicional
  if (props.totalRegistered === 0) {
    return <p className="empty">Aún no hay estudiantes registrados.</p>;
  }

  if (props.students.length === 0) {
    return <p className="empty">Ningún estudiante coincide con este filtro.</p>;
  }

  return (
    <div className="list">
      {props.students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onDelete={props.onDelete}
        />
      ))}
    </div>
  );
}

export default StudentList;
