"use client";
import { motion } from "motion/react";

const page = () => {
  return (
    <div>
      <p className="bg-red-50">Hello 1</p>
      <motion.div
        className="w-[150px] h-[100px] bg-[#ff0088] rounded-lg"
        animate={{ rotate: 180 }}
        transition={{ duration: 1 }}
      />
      <p>Hello 2</p>
      <motion.button
        className="bg-red-100"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      >
        Hello
      </motion.button>
    </div>
  );
};

export default page;
