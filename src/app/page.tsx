import ThemeToggle from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="p-5">
      <div className="w-full flex justify-end">
        <ThemeToggle />
      </div>
      <h1 className="font-bold text-blue-500 font-barlow">
        Welcome to the course Barlow!
      </h1>
      <h1 className="font-bold text-blue-500">Welcome to the course !</h1>
      <h1 className="font-bold text-blue-500 font-instrument">
        Welcome to the course instrucment font!
      </h1>
      <h1 className="font-bold text-blue-500 font-geist">
        Welcome to the course geist font!
      </h1>
      <Button variant="destructive">Click here</Button>
    </div>
  );
}
