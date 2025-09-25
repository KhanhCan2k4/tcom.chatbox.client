function Greeting() {
  const hour = new Date().getHours();

  let greeting = "Hello";
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  return (
    <div className="mb-6">
      <p className="text-center text-4xl">{greeting}, how can I help you?</p>
    </div>
  );
}

export default Greeting;
