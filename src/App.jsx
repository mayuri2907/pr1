import React from "react";

function App() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="bg-gray-900 border border-gray-700 p-10 rounded-2xl shadow-2xl text-center">

        <h1 className="text-4xl font-bold text-cyan-400 mb-4">
          Welcome to React
        </h1>

        <p className="text-gray-200 text-lg mb-3">
          This is a simple React application.
        </p>

        <p className="text-gray-400">
          Created using JSX and Functional Components.
        </p>

        <button className="mt-6 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-lg">
          Get Started....
        </button>

      </div>
    </div>
  );
}

export default App;