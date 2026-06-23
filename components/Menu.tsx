"use client";
import Link from "next/link";
import OrnamentDivider from "./Ornament";
import Image from "next/image";

export default function Menu({ setIsOpen }: { setIsOpen: (value: boolean) => void }) {
    return (

        <><nav className="flex flex-col gap-4 p-6">
        <OrnamentDivider />
        <h3><Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="hover:text-[var(--text-accent)] font-bold transition-colors"
        > Home</Link></h3>

        <h3> <Link
          href="/catalog"
          onClick={() => setIsOpen(false)}
          className="hover:text-[var(--text-accent)] font-bold transition-colors"
        >
          Catalog
        </Link></h3>

        <h3><Link
          href="/delivery"
          onClick={() => setIsOpen(false)}
          className="font-bold hover:text-[var(--text-accent)] transition-colors"
        >
          Info about delivery
        </Link></h3>

        <h3><Link
          href="/payment"
          onClick={() => setIsOpen(false)}
          className="font-bold text-lg hover:text-[var(--text-accent)] transition-colors"
        >
          Info about payment
        </Link></h3>

        <h3><Link
          href="/order"
          onClick={() => setIsOpen(false)}
          className="font-bold text-lg hover:text-[var(--text-accent)] transition-colors"
        >
          Info about order
        </Link></h3>
      </nav>
      <div className="fixed bottom-0 left-0 w-full  flex justify-center  p-4">
          <Image
            src="/ornm.png"
            alt="ornament divider"
            width={200}
            height={40} />
        </div></>
        
    )
}