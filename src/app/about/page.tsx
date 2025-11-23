import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white flex">

      <div className="flex flex-col my-30 gap-10 p-20">
        <Link href="/home">
          <Button className="hover:bg-red-700 text-white font-bold text-xl">
            Home
          </Button>
        </Link>

        <Link href="/about">
          <Button className="bg-red-600 hover:bg-red-700 text-gray-300 font-bold text-xl">
            About
          </Button>
        </Link>

        <Link href="/education">
          <Button className="hover:bg-red-700 text-gray-300 font-bold text-xl">
            Education
          </Button>
        </Link>

        <Link href="/hobbies">
          <Button className="hover:bg-red-700 text-gray-300 font-bold text-xl">
            Hobbies
          </Button>
        </Link>

        <Link href="/contact">
          <Button className="hover:bg-red-700 text-gray-300 font-bold text-xl">
            Contact
          </Button>
        </Link>

      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <img 
          src="/mypic.jpg" 
          alt="My Picture" 
          className="w-60 h-60 object-cover rounded-lg"
        />
        <p className="text-center text-lg">
          My name is <strong>Ednard John C. Perez</strong>, 19 Years old. I am a 2nd Year Computer Science Student at Naga College Foundation.
        </p>

      </div>
    </div>
  );
}
