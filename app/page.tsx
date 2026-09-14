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
        <main className="max-w-8xl mx-auto px-15 py-2 flex gap-10 justify-start">
          
          {/* LEFT COLUMN (весь контент) */}
          <div className="flex-1 flex flex-col gap-3">

            {/* TOP SECTION */}
            <section className="flex items-start gap-15">

              {/* ICON */}
              <div className="flex flex-col">
                <div className="my-2">
                  <Diamond />
                </div>

                <Image
                  src="/vsi_svyati.jpg"
                  alt="Ікона"
                  width={300}
                  height={300}
                  className="rounded-lg"
                />

                <div className="my-2">
                  <Diamond />
                </div>
              </div>

              {/* TEXT */}
              <div className="flex flex-col max-w-xl">
                <h1 className="text-4xl font-bold text-center">
                  Orthodox Icon Painting
                </h1>

                <OrnamentDivider />

                <h2 className="text-3xl text-center">
                  created with prayer and inspiration
                </h2>

                <div className="rounded-lg bg-[var(--ui)] p-3 my-2">
                  Discover the timeless art of Orthodox iconography,
                  where spirituality meets creativity.
                  Each icon is a masterpiece created with 
                  devotion and craftsmanship, reflecting centuries 
                  of tradition and faith. Icons are painted using 
                  natural pigments in egg tempera on linden wood panels 
                  prepared with gesso. 
                  Gold leaf adds a special spiritual light to each image.
                </div>

                <Link
                  href="/catalog"
                  className="inline-flex w-fit bg-[var(--ui-accent)] font-bold font-title my-4 px-4 py-2 rounded-lg hover:bg-[var(--text-accent)] transition-colors"
                >
                  Catalog →
                </Link>

                <div className="my-2">
                  <h2>Contact</h2>
                  <p>Phone: +380 50 123 4567 Email: oxana36@gmail.com Oslo, Norway</p>
                </div>
              </div>

            </section>

            {/* FEATURES */}
            <section className="flex justify-between gap-6 flex-wrap">

              <div className="flex flex-col items-center text-center">
                <Wheat size={40} />
                <h4>25 years of experience</h4>
                <p className="text-sm font-medium">painstaking manual work</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <Brush size={40} />
                <h4>Natural pigments</h4>
                <p className="text-sm font-medium">on egg yolk emulsion</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <TreeDeciduous size={40} />
                <h4>Linden boards</h4>
                <p className="text-sm font-medium">with levkas</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <Sparkles size={40} />
                <h4>Gold leaf</h4>
                <p className="text-sm font-medium">symbol of paradise</p>
              </div>

            </section>

          </div>

          {/* RIGHT SIDEBAR MENU
          <aside className="fixed right-4 top-20 w-40">
            <nav className="flex flex-col gap-4 p-6 bg-[var(--ui-accent)] rounded-lg">
              <OrnamentDivider />

             <h2> <Link className="font-bold hover:text-[var(--text-accent)]" href="/">Home</Link></h2>
              <h2> <Link className="font-bold hover:text-[var(--text-accent)]" href="/catalog">Catalog</Link></h2>
              <h2> <Link className="font-bold hover:text-[var(--text-accent)]" href="/delivery">Delivery</Link></h2>
              <h2> <Link className="font-bold hover:text-[var(--text-accent)]" href="/payment">Payment</Link></h2>
              <h2> <Link className="font-bold hover:text-[var(--text-accent)]" href="/order">Order</Link></h2>
              <Image src="/ornm.png" alt="ornament divider" width={200} height={40} />
            </nav>
          </aside> */}

          {/* RIGHT COLUMN */}
          <aside className="flex flex-col items-center gap-6 w-[250px] max-w-full pt-3">

            <h2 className="text-2xl font-bold text-center">My Facebook</h2>
            <p className="text-sm text-center max-w-xs">
              Visit my Facebook page to see my works and posts.
              You can also reach me there through Messenger.
            </p>

            {/* scale the full-size embed down instead of shrinking width,
                so the post renders in full and isn't cropped */}
            <div style={{ width: 250, height: 332, overflow: "hidden" }}>
              <div style={{ width: 500, height: 664, transform: "scale(0.5)", transformOrigin: "top left" }}>
                <iframe
                  src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid095ugTcirvjdFneHknCHbsJB78JWC2ZPS8aofYCH2wDhgfiX9mreYm6EprKLLDhH2l%26id%3D100092309319798&show_text=true&width=500"
                  width="500"
                  height="664"
                  style={{ border: "none", overflow: "hidden" }}
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            </div>

            {/* ABOUT ME */}
            <Link href="/about_me" className="flex items-center gap-3 group">
              <Image
                src="/main_page/Oksana.jpg"
                alt="Oksana"
                width={64}
                height={64}
                className="rounded-full object-cover w-16 h-16"
              />
              <p className="text-sm">
                I am a master icon painter. Learn more about me and the
                work process{" "}
                <span className="font-bold group-hover:text-[var(--text-accent)]">
                  →
                </span>
              </p>
            </Link>
          </aside>

        </main>
    
  );
}