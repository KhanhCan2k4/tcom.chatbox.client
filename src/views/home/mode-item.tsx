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
      className={`flex justify-between items-center hover:bg-gray-200 px-4 cursor-pointer text-xs py-3`}
    >
      <div>
        <h5 className="font-bold mb-1">{description}</h5>
        <span>{name}</span>
      </div>
      {!isActice ? (
        <button className="p-2 rounded-3xl cursor-pointer bg-[#0b57d0] text-white font-bold text-xs">
          New
        </button>
      ) : (
        <button className="h-8 w-8 flex items-center justify-center">
          <FaRegCircleCheck size={20} />
        </button>
      )}
    </div>
  );
}
