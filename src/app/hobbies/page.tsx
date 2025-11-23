import Link from "next/link";
import { Button } from "@/components/ui/button";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Hobbies() {
  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* Sidebar Navigation (left) */}
      <div className="flex flex-col mt-30 gap-10 p-20">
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
          <Button className="bg-red-600 hover:bg-red-700 text-white font-bold text-xl">
            Hobbies
          </Button>
        </Link>

        <Link href="/contact">
          <Button className="hover:bg-red-700 text-gray-300 font-bold text-xl">
            Contact
          </Button>
        </Link>
      </div>

      {/* Carousel + Description */}
      <div className="flex-1 flex flex-col justify-center items-center p-6">
        {/* Carousel */}
        <Carousel className="w-full max-w-md">
          <CarouselContent>
            <CarouselItem>
              <img
                src="/chess.jpg"
                alt="Chess"
                className="w-full h-64 object-cover rounded-lg"
              />
            </CarouselItem>
            <CarouselItem>
              <img
                src="/onlineg.jpeg"
                alt="Online Games"
                className="w-full h-64 object-cover rounded-lg"
              />
            </CarouselItem>
            <CarouselItem>
              <img
                src="/riding.jpeg"
                alt="Motorcycle"
                className="w-full h-64 object-cover rounded-lg"
              />
            </CarouselItem>
          </CarouselContent>

          <div className="flex justify-between mt-4">
            <CarouselPrevious className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
              Prev
            </CarouselPrevious>
            <CarouselNext className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
              Next
            </CarouselNext>
          </div>
        </Carousel>

        {/* Hobbies Description */}
        <p className="text-center max-w-lg text-gray-200 mt-6">
          <strong>My Hobbies</strong><br />
          I enjoy activities that challenge my mind and give me a sense of freedom. Playing chess sharpens my strategy and critical thinking, while playing online games allows me to unwind and connect with friends in a fun, competitive environment. Riding my motorcycle gives me a thrill and a chance to explore new places, combining adventure with relaxation. These hobbies keep me balanced, focused, and always ready for new challenges.
        </p>
      </div>

    </div>
  );
}
