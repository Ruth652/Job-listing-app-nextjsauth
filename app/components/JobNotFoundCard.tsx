interface JobNotFoundCardProps {
  type: "nojob" | "nobookmark";
}

const JobNotFoundCard: React.FC<JobNotFoundCardProps> = ({ type }) => {
  return (
    <div className="p-6 border border-gray-300 rounded-lg text-center text-gray-600">
      {type === "nojob" ? "No job postings found." : "No bookmarks yet."}
    </div>
  );
};

export default JobNotFoundCard;
