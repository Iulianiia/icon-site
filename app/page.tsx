"use client";
import Header from '@/components/Header';
import Image from "next/image";
import { Leaf, Brush, Heart, Wheat, Sparkles, TreeDeciduous } from "lucide-react";
import { Cinzel } from "next/font/google";
import "./globals.css";
import OrnamentDivider from "../components/Ornament";
import WaveOrnament from "../components/WaveOrnament";
import Diamond from "../components/DiamondOrnament";
import Link from "next/link";

export default function Home() {
  return (
      <main className="max-w-8xl mx-auto px-15 py-4 flex flex-col gap-2">

        {/* ВЕРХ: текст зліва + ікона справа */}
        <div className="flex justify-center items-start gap-15">
          {/* ПРАВА КОЛОНКА (ікона) */}
          <div className="flex flex-col">
     
              <div className="my-2">
                <Diamond />
              </div>
            <Image
              src="/russ.jpg"
              alt="Ікона"
              width={300}
              height={300}
              className="rounded-lg"
            />
            <div className="my-2">
                <Diamond />
              </div> 
          </div>
          {/* ЛІВА КОЛОНКА (текст зверху вниз) */}
          <div className="flex flex-col max-w-xl gap-0">
            <h1   className="text-4xl font-bold text-center ">
              Orthodox Icon Painting
            </h1>
            <OrnamentDivider />

            <h2 className="text-3xl text-center ">
              created with prayer and inspiration
            </h2>

            <div className="rounded-lg bg-[var(--ui)]  p-3 my-2 " >
              Discover the timeless art of Orthodox iconography,
              where spirituality meets creativity.
              Each icon is a masterpiece created with devotion 
              and craftsmanship, reflecting centuries of tradition and faith.
              Icons are painted using natural pigments in egg tempera
              on linden wood panels prepared with gesso.
              Gold leaf adds a special spiritual light to each image.
            </div>
            <Link className=" inline-flex w-fit 
             bg-[var(--ui-accent)]
             font-bold 
             font-title
             my-4
             px-4 py-2 rounded-lg 
             hover:bg-[var(--ui)] 
             transition-colors"
              href="/catalog">
              Catalog →
            </Link>
            <div className="my-2">
              <h2>Contact</h2>
              <p>Phone: +380 50 123 4567</p>
              <p>Email: oxana36@gmail.com</p>
              <p>Oslo, Norway</p>
            </div>
          </div>



        </div>

        {/* НИЗ: features в ряд */}
        <div className="flex justify-between gap-6 flex-wrap">

          <div className="feature flex flex-col items-center text-center">
            <Wheat size={40} />
            <h4>25 years of experience</h4>
            <h2 className="text-sm font-medium">painstaking manual work</h2>
          </div>

          <div className="feature flex flex-col items-center text-center">
            <Brush size={40} />
            <h4>Natural pigments</h4>
            <h2 className="text-sm font-medium">on egg yolk emulsion</h2>
          </div>

          <div className="feature flex flex-col items-center text-center">
            <TreeDeciduous size={40} />
            <h4>Linden boards</h4>
            <h2 className="text-sm font-medium">with poppy and levkas</h2>
          </div>

          <div className="feature flex flex-col items-center text-center">
            <Sparkles size={40} />
            <h4>Gold leaf</h4>
            <h2 className="text-sm font-medium" >is a symbol of paradise</h2>
          </div>

        </div>

      </main>
  );
}