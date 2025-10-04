import { FaRegCircleCheck } from "react-icons/fa6";

interface IProps {
  name: string;
  description: string;
  isActice: boolean;
  onClick?: () => void;
}

export default function ModeItem({ name, description, isActice, onClick }: IProps) {
  return (
    <div
      onClick={onClick}
      className={`
        flex justify-between items-center 
        border border-gray-200
        hover:border-blue-100
        transition-all duration-200
        px-5 py-4 cursor-pointer
      `}
    >
      <div className="flex flex-col">
        <h5 className="font-semibold text-gray-900 text-sm mb-1">{description}</h5>
        <span className="text-gray-500 text-xs">{name}</span>
      </div>
      {!isActice ? (
        <button
          className="
            py-1.5 px-4 
            rounded-full 
            bg-gradient-to-r from-blue-500 to-blue-700 
            text-white text-xs font-semibold 
            shadow-sm hover:shadow-md 
            transition-all duration-200
          "
        >
          New
        </button>
      ) : (
        <div
          className="
            h-9 w-9 flex items-center justify-center
            rounded-full bg-green-100 text-green-600
          "
        >
          <FaRegCircleCheck size={18} />
        </div>
      )}
    </div>
  );
}
