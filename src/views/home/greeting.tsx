import { useUser } from "@/providers/user-provider";

function Greeting() {
  const hour = new Date().getHours();
  const { user } = useUser();
  let greeting = "Hello";
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  if (user) greeting += " " + user.fullname;

  return (
    <div className="mb-6 flex justify-center items-center flex-col">
      <span
        className="
          text-center 
          text-5xl 
          font-bold 
          bg-gradient-to-tr from-gray-500 via-blue-500 to-blue-800 
          bg-clip-text 
          text-transparent
          py-2 
        "
      >
        {greeting},{" "}
      </span>
      <span className="text-4xl font-medium"> how can I help you?</span>
    </div>
  );
}

export default Greeting;
