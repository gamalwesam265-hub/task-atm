function Result({ notes }) {
  return (
    <div>
      <h3>تفاصيل الأوراق:</h3>
      <ul>
        {Object.entries(notes).map(([note, count]) => (
          <li key={note}>
            {note} : {count}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Result;