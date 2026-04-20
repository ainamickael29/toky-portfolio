import { GiStarShuriken } from "react-icons/gi";

function BarSeparation() {
  return (
    <div className="my-10 px-6 md:px-20 py-5 border-t border-b border-gray-600 uppercase text-sm lexend">

      <div className="flex flex-wrap md:flex-nowrap items-center justify-center md:justify-between gap-4 md:gap-0 text-center">

        <div className="flex items-center gap-2">
          <GiStarShuriken />
          <span>design UI / UX</span>
        </div>

        <div className="flex items-center gap-2">
          <GiStarShuriken />
          <span>web interactive</span>
        </div>

        <div className="flex items-center gap-2">
          <GiStarShuriken />
          <span>responsive design</span>
        </div>

        <div className="flex items-center gap-2">
            <GiStarShuriken />
          <span>conception web</span>
        </div>

      </div>
    </div>
  );
}

export default BarSeparation;