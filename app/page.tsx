import Header from '@/components/Header';
import Image from "next/image";
export default function Home() {
  return (
    <main className="flex items-center gap-10 px-10 py-10 max-w-6xl mx-auto">

      {/* Картинка */}
      <Image
        src="/russ.jpg"
        alt="Ікона"
        width={400}
        height={400}
        className="rounded-lg"
      />

      {/* Текст */}
      <div className="bg-[var(--ui-accent)] p-6 rounded-lg">
        <ul className="space-y-2 text-lg text-[var(--text)]">
          <li>Досвід роботи 25 років</li>
          <li>Натуральні пігменти на яєчній емульсії</li>
          <li>Липові дошки з паволокою та левкасом</li>
          <li>Сусальнє золото</li>
        </ul>
      </div>
    </main>
  );
}