"use client";
import Link from "next/link";
export default function OrderPage() {
    return (
        <main className="max-w-8xl mx-auto px-15 py-10 flex gap-10 justify-start">
            <div className="flex-1 flex flex-col gap-3">
                <h1 className="text-4xl font-bold text-center">You have not started your order yet.</h1>
                <div className="rounded-lg bg-[var(--ui)] p-3 my-2">
                    Please select a category from the sidebar to begin your order.
                </div>
                <Link href="/catalog" className="font-bold hover:text-[var(--text-accent)]">
                    Go to Catalog
                </Link>
            </div>
        </main>
    );
}