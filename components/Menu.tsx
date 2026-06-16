import Link from "next/link";
export default function Menu({ setIsOpen }: { setIsOpen: (value: boolean) => void }) {
    return (

        <nav className="flex flex-col gap-4 p-6">
                <Link href="/" onClick={() => setIsOpen(false)} className="font-bold text-lg">
            Home
          </Link>

                <Link href="/catalog" onClick={() => setIsOpen(false)} className="font-medium text-lg">
            Catalog
          </Link>
          <Link href="/delivery" onClick={() => setIsOpen(false)} className="font-medium text-lg">
            Information about delivery
          </Link>
          <Link href="/payment" onClick={() => setIsOpen(false)} className="font-medium text-lg">
            Information about payment
          </Link>
          <Link href="/order" onClick={() => setIsOpen(false)} className="font-medium text-lg">
           Information about order
          </Link>
        </nav>
        
    )
}