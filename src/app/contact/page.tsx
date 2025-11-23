import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white flex">

   
      <div className="flex flex-col my-30 gap-10 p-20">
        <Link href="/home">
          <Button className="hover:bg-red-700 text-white font-bold text-xl">
            Home
          </Button>
        </Link>

        <Link href="/about">
          <Button className="hover:bg-red-700 text-gray-300 font-bold text-xl">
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
          <Button className="bg-red-600 hover:bg-red-700 text-gray-300 font-bold text-xl">
            Contact
          </Button>
        </Link>
      </div>

      
      <div className="flex-1 flex flex-col items-start justify-center gap-6 p-20">
        <h1 className="text-4xl font-bold mb-4">Contact Me</h1>

        <p><span className="font-semibold">Name:</span> Ednard John C. Perez</p>
        <p><span className="font-semibold">CP Number:</span> 09222555100</p>
        <p><span className="font-semibold">Email:</span> <a href="ejperez@gbox.ncf.edu.ph" className="text-red-600 hover:underline">ejperez@gbox.ncf.edu.ph</a></p>
        
        <div className="flex gap-4 mt-4">
          <Link href="" target="_blank" className="text-blue-600 hover:underline">
            Facebook
          </Link>
          <Link href="" target="_blank" className="text-pink-500 hover:underline">
            Instagram
          </Link>
        </div>
      </div>
      <img 
          src="/me.gif" 
          alt="con" 
          className="w-60 h-60 object-cover rounded-lg, mx-20"
        />
    </div>
    
  );
}
