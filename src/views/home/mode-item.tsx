import "@/styles/liquid-glass.css";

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
      className={`${isActice ? "liquid-glass" : "border-1 border-white"} rounded-2xl z-50 p-2 cursor-pointer`}
    >
      <h3>{name}</h3>
    </div>
  );
}
