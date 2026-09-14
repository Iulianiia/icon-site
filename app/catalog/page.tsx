"use client";
import Link from "next/dist/client/link";
import Image from "next/image";
import { categories } from "../data/categories";
export default function Catalog() {


    return (
       <main className="max-w-8xl mx-auto px-15 py-4  flex flex-col gap-2 justify-start">
        <h1 className="text-3xl text-center font-bold">Catalog</h1>

        <div className="grid grid-cols-5 mb-12 gap-6">
            {categories.map((item) => (
              
            <div
                key={item.id}
                className="bg-[var(--ui)] rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer flex flex-col"
            >
                {/* IMAGE */}
                <div className="flex-1 p-3">
                <Image
                    src={item.image}
                    alt={item.name}
                    width={500}
                    height={600}
                    className="w-full h-full object-contain"
                />
                </div>

                {/* BOTTOM SECTION */}
                <div className="p-3 flex flex-col gap-2 text-center">
                

                <Link
                    href={`/order/${encodeURIComponent(item.name)}`}
                    className="bg-[var(--ui-accent)]  font-bold text-[var(--text)] py-1 rounded-md hover:bg-[var(--text-accent)] transition-colors"
                >
                   {item.name}
                </Link>
                </div>
            </div>
            ))}
        </div>
        </main>
    );
}