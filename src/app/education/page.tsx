import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Education() {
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
          <Button className="bg-red-600 hover:bg-red-700 text-gray-300 font-bold text-xl">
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

      <div className="flex-1 flex flex-col items-start justify-center gap-6">
        <ul className="list-disc pl-60 space-y-8 text-lg">
          <li>
            <strong>Primary:</strong> Milaor Central School (2012-2018)
          </li>
          <li>
            <strong>Secondary:</strong><br />
            <strong>Highschool:</strong> Milaor National HighSchool (2018-2022)<br />
            <strong>Senior Highschool:</strong> Milaor National HighSchool (2022-2024) - Computer System Servicing (CSS)
          </li>
          <li>
            <strong>College:</strong> Naga College Foundation (2024-Present) - Bachelor of Science in Computer Science
          </li>
        </ul>
      </div>
    </div>
  );
}
