"use client";
import React from 'react';
import Menu from './Menu';
export default function Header() {
 const [isOpen, setIsOpen] = React.useState(false);
 
  return (
    <header className="w-full bg-[var(--text-accent)] px-10 py-0 sticky top-0 left-0 flex items-center justify-between">
      <h1 className=" font-title font-bold text-lg tracking-[0.4em]"> ORTODOX ICON</h1>
      {/* <button onClick={() => setIsOpen(!isOpen)}   
      className=" text-2xl">
         ☰
      </button>
      {isOpen   && (
      <div
          className="fixed inset-0 bg-black/40"
          onClick={() => setIsOpen(false)}
        />
        )}
        <aside className=
        {`fixed top-0 right-0 h-full w-64 bg-[#A7A6B0] transform ${isOpen ? "translate-x-0" : "translate-x-full"} 
        transition-transform duration-300`}>
          <Menu setIsOpen={setIsOpen}/>
        </aside> */}
       

    </header>
  );
}