import { useNavigate } from "react-router-dom";
import { GoArrowLeft } from "react-icons/go";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 px-5 h-8 rounded-full
      border border-[var(--border-color)]
      hover:bg-[var(--hover-bg)]
      transition duration-300 text-[var(--primary)] text-xs uppercase
      group"
    >
      <GoArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
      Retour
    </button>
  );
}

export default BackButton;