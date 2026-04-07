import { useParams, Link, useNavigate } from "react-router-dom";
import { data } from "../data/mockData";

function Category() {
  const { id } = useParams();
  const navigate = useNavigate();

  const category = data.find((cat) => cat.id === id);

  if (!category) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl text-red-500 mb-4">Category not found</h2>
        <Link to="/" className="text-indigo-400 hover:underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-4 border-b border-gray-700 gap-4">
        <h1 className="text-3xl font-bold text-white">{category.category}</h1>
        <button 
          onClick={() => navigate(`/learn/${category.id}`)}
          className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 outline-none rounded-lg font-semibold transition-colors flex items-center shadow-lg truncate cursor-pointer"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Start Learning
        </button>
      </div>

      <div className="bg-gray-800 rounded-2xl shadow-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-700/50 text-gray-300">
                <th className="py-4 px-6 border-b border-gray-600 font-medium">Kanji / Word</th>
                <th className="py-4 px-6 border-b border-gray-600 font-medium">Reading</th>
                <th className="py-4 px-6 border-b border-gray-600 font-medium">Meaning</th>
              </tr>
            </thead>
            <tbody>
              {category.words.map((word, index) => (
                <tr key={index} className="hover:bg-gray-700/30 border-b border-gray-700 last:border-0 transition-colors">
                  <td className="py-4 px-6 text-xl text-white font-medium">{word.kanji}</td>
                  <td className="py-4 px-6 text-gray-300">{word.reading || "-"}</td>
                  <td className="py-4 px-6 text-indigo-300">{word.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-8">
        <Link to="/" className="text-gray-400 hover:text-white transition-colors flex items-center w-fit">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Categories
        </Link>
      </div>
    </div>
  );
}

export default Category;
