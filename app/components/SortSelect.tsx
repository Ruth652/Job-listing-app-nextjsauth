import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
type SortOption = "relevant" | "name" | "date" | "popularity";

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const SortSelect: React.FC<SortSelectProps> = ({ value, onChange }) => {
  return (
    <div className="flex h-5">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="block appearance-none w-full bg-white  "
      >
        <option value="relevant">Most Relevant</option>
        <option value="name">&nbsp;&nbsp;&nbsp;Name</option>
        <option value="date">&nbsp;&nbsp;&nbsp;Earliest</option>
        <option value="popularity">&nbsp;&nbsp;&nbsp;Trending</option>
      </select>
      <div className="">
        <FontAwesomeIcon icon={faChevronDown} />
      </div>
    </div>
  );
};

export default SortSelect;
