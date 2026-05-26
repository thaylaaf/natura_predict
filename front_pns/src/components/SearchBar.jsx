// src/components/SearchBar.jsx
import React from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

const SearchBar = ({ searchTerm, setSearchTerm, placeholder }) => {
  const placeholderText = placeholder || "Pesquise por nome, fórmula, SMILES...";

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleClear = () => {
    setSearchTerm('');
  };

  return (
    <div className="flex items-center w-full px-4 py-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-200/80 focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-100 transition-all duration-300">
      <div className="flex-none text-slate-400 group-focus-within:text-teal-600 transition-colors mr-2">
        <FaSearch className="w-5 h-5" />
      </div>
      <input
        type="text"
        placeholder={placeholderText}
        value={searchTerm}
        onChange={handleChange}
        className="flex-grow text-slate-800 bg-transparent outline-none placeholder:text-slate-400 font-light text-base md:text-lg w-full"
      />
      {searchTerm && (
        <button
          type="button"
          onClick={handleClear}
          className="flex-none p-1 text-slate-400 hover:text-rose-500 rounded-full hover:bg-slate-100 transition-all cursor-pointer"
          title="Limpar busca"
        >
          <FaTimes className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;