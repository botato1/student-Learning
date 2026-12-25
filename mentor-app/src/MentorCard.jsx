function MentorCard({ name, category, bio }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <span>{category}</span>
      <p>{bio}</p>
    </div>
  );
}

export default MentorCard;