function MentorCard({ name, category, bio }) {
  const badgeColor =
    category === "법인기업"
      ? "bg-blue-50 text-blue-600"
      : category === "개인기업"
      ? "bg-green-50 text-green-600"
      : "bg-gray-100 text-gray-600";

  return (
    <div className="border border-gray-300 rounded-xl p-4 text-left transition hover:shadow-xl hover:-translate-y-1">
      <h3 className="text-lg font-bold mb-2">{name}</h3>
      <span className={`inline-block text-sm px-2.5 py-0.5 rounded-full ${badgeColor}`}>
        {category}
      </span>
      <p className="mt-3 text-gray-700">{bio}</p>
    </div>
  );
}

export default MentorCard;