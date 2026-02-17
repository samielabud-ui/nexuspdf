
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center text-white font-bold">A</div>
          <span className="text-xl font-bold tracking-tight text-slate-800 serif italic">AcademiaGen</span>
        </div>
        <nav className="hidden md:flex space-x-6 text-sm font-medium text-slate-500">
          <a href="#" className="hover:text-slate-900">Documentação</a>
          <a href="#" className="hover:text-slate-900">Exemplos</a>
          <a href="#" className="hover:text-slate-900">Sobre</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
