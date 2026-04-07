import { Link } from "react-router-dom";
import { data } from "../data/mockData";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="text-center mb-10">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-4"
        >
          Welcome to FlipVocab!
        </motion.h1>
        <p className="text-gray-400 text-lg">Select a category to start learning vocabulary.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Link to={`/category/${cat.id}`} className="block h-full group">
              <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-indigo-500 transition-colors h-full flex flex-col justify-between shadow-lg">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                    {cat.category}
                  </h2>
                  <p className="text-gray-400">
                    {cat.words.length} words
                  </p>
                </div>
                <div className="mt-6 flex items-center text-indigo-400">
                  <span className="font-semibold">View Details</span>
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Home;
