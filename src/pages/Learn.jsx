import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { data } from "../data/mockData";
import FlashCard from "../components/FlashCard";
import { motion, AnimatePresence } from "framer-motion";

function Learn() {
  const { id } = useParams();
  const category = data.find((cat) => cat.id === id);

  const [wordIndex, setWordIndex] = useState(0);

  if (!category) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl text-red-500 mb-4">Category not found</h2>
        <Link to="/" className="text-indigo-400 hover:underline">Return Home</Link>
      </div>
    );
  }

  const words = category.words;
  const currentWord = words[wordIndex];

  const nextCard = () => {
    setWordIndex((prev) => (prev + 1) % words.length);
  };

  const prevCard = () => {
    setWordIndex((prev) => (prev - 1 + words.length) % words.length);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full pt-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-200 mb-2">{category.category}</h1>
        <p className="text-indigo-400 font-medium tracking-wide uppercase text-sm">
          Card {wordIndex + 1} of {words.length}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={wordIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <FlashCard word={currentWord} />
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center gap-8 mt-12 p-3 bg-gray-800 rounded-full shadow-lg border border-gray-700">
        <button 
          onClick={prevCard} 
          className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          aria-label="Previous card"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>

        <button 
          onClick={nextCard} 
          className="p-3 text-white bg-indigo-500 hover:bg-indigo-600 rounded-full transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer"
          aria-label="Next card"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      
      <div className="mt-12">
        <Link to={`/category/${category.id}`} className="text-gray-400 hover:text-white transition-colors flex items-center group">
          <svg className="w-5 h-5 mr-1 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to list
        </Link>
      </div>
    </div>
  );
}

export default Learn;
