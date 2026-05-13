import { useState, useEffect } from "react";
import axios from "axios";

const JokesCard = () => {
  const [jokes, setJoker] = useState([]);

  const fetchJoker = async () => {
    const response = await axios.get("/api/jokes");
    setJoker(response.data);
  };

  useEffect(() => {
    fetchJoker();
  }, []);
  return (
    <>
      <header className="bg-slate-900 border-b border-slate-800 py-6 px-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              MERN Stack <span className="text-blue-500">Jokes</span>
            </h1>
            <p className="text-slate-400 text-xs mt-1">
              A collection of developer humor
            </p>
          </div>
          <div className="bg-slate-800 text-slate-300 px-4 py-1.5 rounded-lg text-sm font-semibold border border-slate-700">
            Total: {jokes.length}
          </div>
        </div>
      </header>

      <main className="min-h-screen bg-[#f1f5f9] py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jokes.map((joke) => (
            <div
              key={joke.id}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between hover:border-blue-300 transition-colors duration-200"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded uppercase tracking-wider">
                    {joke.category}
                  </span>
                  <span className="text-xs text-slate-400 font-mono italic">
                    #{joke.id}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-800 mb-2">
                  {joke.title}
                </h2>

                <p className="text-slate-600 text-[15px] leading-relaxed mb-6">
                  {joke.content}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                {joke.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-[12px] text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="mt-2 text-xs text-slate-400">
                Created At : {new Date(joke.createdAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default JokesCard;