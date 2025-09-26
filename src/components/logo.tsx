import Image from "next/image";
import TcomLogo from "../../public/assets/tcom_logo.png";
export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Image width={40} height={40} src={TcomLogo} alt="logo" />
      <div>
        <h3 className="font-bold text-lg sm:text-xl">TCOM</h3>
        <p className="text-sm dark:text-gray-300 text-gray-500">Chatbox support</p>
      </div>
    </div>
  );
}
