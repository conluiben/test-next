"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const page = () => {
  useGSAP(() => {
    gsap.utils.toArray(".box").forEach((box) => {
      gsap.to(box, {
        scrollTrigger: {
          trigger: box,
          start: "top center",
          markers: true,
          toggleActions: "restart pause reverse pause",
        },
        x: 100,
        rotation: 360,
        duration: 3,
      });
    });
  });

  return (
    <div className="h-[200vh]">
      <div className="box relative w-[100px] h-[100px] bg-blue-100 top-[50px]">
        A
      </div>
      <div className="box relative w-[100px] h-[100px] bg-orange-100 top-[100px]">
        B
      </div>
      <div className="box relative w-[100px] h-[100px] bg-red-100 top-[400px]">
        C
      </div>
      <div className="box relative w-[100px] h-[100px] bg-green-100 top-[1000px]">
        D
      </div>
      <div className="box relative w-[100px] h-[100px] bg-slate-100 top-[1200px]">
        E
      </div>
    </div>
  );
};

export default page;
