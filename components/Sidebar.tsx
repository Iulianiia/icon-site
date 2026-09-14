"use client";
import OrnamentDivider from "../components/Ornament";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useOrder } from "@/context/OrderContext";
import { useEffect } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const { order } = useOrder() || {};
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <aside
      className={`fixed right-4 top-20 z-50 bg-[var(--ui-accent)] rounded-lg transition-all duration-300 overflow-hidden ${
        open ? "w-40 p-5" : "w-10 h-10 p-2"
      }`}
    >
      <button  className="text-2xl" onClick={() => setOpen(!open)}>
        {open ? "←" : "☰"}
      </button>

      {open && ( <nav className="flex flex-col gap-4 p-6 bg-[var(--ui-accent)] rounded-lg">
          <div className="scale-150 origin-center">
            <OrnamentDivider />
          </div>
            <h2>
              <Link href="/" className="font-bold hover:text-[var(--text-accent)]">
                Home
              </Link>
            </h2>

            <h2>
              <Link href="/catalog" className="font-bold hover:text-[var(--text-accent)]">
                Catalog
              </Link>
            </h2>

            <h2>
              <Link href="/delivery" className="font-bold hover:text-[var(--text-accent)]">
                Delivery
              </Link>
            </h2>

            <h2>
              <Link href="/payment" className="font-bold hover:text-[var(--text-accent)]">
                Payment
              </Link>
            </h2>

            <h2>
              
               <Link href="/order" className="font-bold hover:text-[var(--text-accent)]">
                  Order
                </Link>
              
            </h2>

            <Image
              src="/ornm.png"
              alt="ornament divider"
              width={200}
              height={40}
            />
          </nav>
           )}
    </aside>
    );
}