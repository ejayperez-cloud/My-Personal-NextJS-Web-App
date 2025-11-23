import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Side navigation */}
      <div className="flex flex-col my-30 gap-10 p-20">
        <Link href="/home">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-bold text-xl">
            Home
          </Button>
        </Link>

        <Link href="/about">
          <Button className="hover:bg-red-700 hover-lg text-gray-300 font-bold text-xl">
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

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center">
        <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
           Welcome to My Personal NextJS Web App!
        </h1>
         <img 
          src="/twit.gif" 
          alt="twit" 
          className="w-60 h-60 object-cover rounded-lg"
        />
    
      </div>
    </div>
  );
}
