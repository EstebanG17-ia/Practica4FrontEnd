function StudentCard(props) {
  const { student } = props;
  const status = student.grade >= 70 ? "Aprobado" : "Reprobado";

  return (
    <article className={status === "Aprobado" ? "card passed" : "card failed"}>
      <h3>{student.name}</h3>
      <p>Curso: {student.course}</p>
      <p>Calificación: {student.grade}</p>
      <p className="status">Estado: {status}</p>
      <button
        type="button"
        className="btn-delete"
        onClick={() => props.onDelete(student.id)}
      >
        Eliminar estudiante
      </button>
    </article>
  );
}

export default StudentCard;
