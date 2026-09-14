/*
"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { categories } from "../../data/categories";
import Diamond from "../../../components/DiamondOrnament";
import { useOrder } from "@/context/OrderContext";

const sizes = [
  { label: "10 x 15", price: 280, index_n: 0, index: 0 },
  { label: "15 x 20", price: 310, index_n: 5, index: 5 },
  { label: "20 x 25", price: 340, index_n: 10, index: 10 },
  { label: "22 x 27", price: 350, index_n: 15, index: 15 },
  { label: "23 x 29", price: 370, index_n: 18, index: 20 },
  { label: "25 x 30", price: 400, index_n: 20, index: 25 },
  { label: "29 x 35", price: 450, index_n: 25, index: 30 },
  { label: "43 x 49", price: 550, index_n: 35, index: 35 },
  { label: "45 x 52", price: 580, index_n: 40, index: 40 },
];

const nimbus = [
  { label: "gold", price: 10 },
  { label: "ocher", price: 0 },
];

const backgrounds = [
  { label: "gold", price: 20 },
  { label: "light ocher", price: 0 },
  { label: "ocher", price: 0 },
  { label: "malachite", price: 0 },
];

const polya = [
  { label: "gold", price: 30 },
  { label: "brown", price: 10 },
  { label: "ocher", price: 10 },
  { label: "navy blue", price: 10 },
  { label: "blue", price: 10 },
  { label: "emerald green", price: 10 },
  { label: "malachite", price: 10 },
  { label: "you own colour write in coments", price: 10 },
];

const embossingOptions = [
  { label: "Nimbus (Halo)", key: "nimbus", price: 20 },
  { label: "Background", key: "background", price: 30 },
];

const board = [
  { label: "with covcheg", price: 10 },
  { label: "without covcheg", price: 0 },
];

export default function Order() {
  const { saveOrder } = useOrder();

  const params = useParams<{ name?: string }>();
  const name = params?.name ? decodeURIComponent(params.name) : "";

  const category = categories.find(
    (item) => item.name === name
  );

  if (!category) {
    return <div>No such category</div>;
  }

  // Default icon визначається тільки з ПОТОЧНОЇ category
  const defaultIcon =
    category.variants?.find(
      (variant) => variant.image === category.image
    )?.name ?? category.variants?.[0]?.name ?? null;

  const [chosenIcon, setChosenIcon] = useState<string | null>(
    defaultIcon
  );

  const [message, setMessage] = useState("");

  const [photo, setPhoto] = useState<File | null>(null);

  const [size, setSize] = useState(sizes[0]);
  const [bg, setBg] = useState(backgrounds[0]);
  const [pl, setPl] = useState(polya[0]);
  const [bd, setBd] = useState(board[0]);
  const [nmb, setNmb] = useState(nimbus[0]);

  const [embossing, setEmbossing] = useState<string[]>([]);

  const toggleEmbossing = (key: string) => {
    setEmbossing((prev) =>
      prev.includes(key)
        ? prev.filter((item) => item !== key)
        : [...prev, key]
    );
  };

  const embossingTotal = embossing.reduce((sum, key) => {
    const option = embossingOptions.find(
      (item) => item.key === key
    );

    return sum + (option?.price ?? 0);
  }, 0);

  const total =
    size.price +
    nmb.price +
    size.index_n +
    bg.price +
    pl.price +
    bd.price +
    embossingTotal +
    size.index;

  const handleSave = () => {
    const newOrder = {
      id: crypto.randomUUID(),

      category,
      icon: chosenIcon,

      size,
      nimbus: nmb,
      background: bg,
      polya: pl,
      board: bd,

      embossing,

      message,

      // Увага: File не варто зберігати в localStorage.
      // Поки просто тримаємо його в поточному стані.
      photoName: photo?.name ?? null,

      total,

      createdAt: new Date().toISOString(),
    };

    saveOrder(newOrder);

    alert("Order saved!");
  };

  return (
    <main>
      <h1 className="text-4xl font-bold text-center">
        {category.name}
      </h1>

      <div className="grid grid-cols-[300px_1px_650px] gap-4  mx-20  my-5">

        // LEFT COLUMN
        <div className="flex flex-col gap-1  items-start">

          <h2 className="text-2xl font-bold text-center">
            Choose icon variant:
          </h2>

          <Diamond />

          <img
            src={
              category.variants?.find(
                (variant) => variant.name === chosenIcon
              )?.image || category.image
            }
            alt={chosenIcon ?? ""}
            width={250}
            className="rounded-md object-cover"
          />

          <Diamond />

          <div className="grid grid-cols-4 gap-4">
            {category.variants?.map((variant) => (
              <div
                key={variant.id}
                className="cursor-pointer"
                onClick={() => setChosenIcon(variant.name)}
              >
                <img
                  src={variant.image}
                  alt={variant.name}
                  width={100}
                />

                <p>{variant.name}</p>
              </div>
            ))}
          </div>
        </div>

        // DIVIDER
        <div className="border-l border-[var(--text)] h-full" />

        // RIGHTCOLUMN 
        <div className="flex flex-col mb-15 gap-3 bg-[var(--ui)] p-4 rounded-lg w-[650px]">

          <div className="flex flex-col gap-5">

            // SIZE
            <div className="flex items-center gap-4">
              <label className="font-bold mx-4">
                Size:
              </label>

              <select
                className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                value={size.label}
                onChange={(e) =>
                  setSize(
                    sizes.find(
                      (item) => item.label === e.target.value
                    ) || sizes[0]
                  )
                }
              >
                {sizes.map((item) => (
                  <option
                    key={item.label}
                    value={item.label}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            // NIMBUS
            <div className="flex items-center gap-4">
              <label className="font-bold mx-4">
                Nimbus (Halo):
              </label>

              <select
                className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                value={nmb.label}
                onChange={(e) =>
                  setNmb(
                    nimbus.find(
                      (item) => item.label === e.target.value
                    ) || nimbus[0]
                  )
                }
              >
                {nimbus.map((item) => (
                  <option
                    key={item.label}
                    value={item.label}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

         //BACKGROUND
            <div className="flex items-center gap-4">
              <label className="font-bold mx-4">
                Background:
              </label>

              <select
                className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                value={bg.label}
                onChange={(e) =>
                  setBg(
                    backgrounds.find(
                      (item) => item.label === e.target.value
                    ) || backgrounds[0]
                  )
                }
              >
                {backgrounds.map((item) => (
                  <option
                    key={item.label}
                    value={item.label}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            // POLYA 
            <div className="flex items-center gap-4">
              <label className="font-bold mx-4">
                Raised borders (polya):
              </label>

              <select
                className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                value={pl.label}
                onChange={(e) =>
                  setPl(
                    polya.find(
                      (item) => item.label === e.target.value
                    ) || polya[0]
                  )
                }
              >
                {polya.map((item) => (
                  <option
                    key={item.label}
                    value={item.label}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            //BOARD 
            <div className="flex items-center gap-4">
              <label className="font-bold mx-4">
                Board (covcheg):
              </label>

              <select
                className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                value={bd.label}
                onChange={(e) =>
                  setBd(
                    board.find(
                      (item) => item.label === e.target.value
                    ) || board[0]
                  )
                }
              >
                {board.map((item) => (
                  <option
                    key={item.label}
                    value={item.label}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          // EMBOSSING
          <div>
            <label className="font-bold">
              Embossing
            </label>

            {embossingOptions.map((option) => (
              <div
                key={option.key}
                className="flex items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={embossing.includes(option.key)}
                  onChange={() =>
                    toggleEmbossing(option.key)
                  }
                />

                <span>{option.label}</span>
              </div>
            ))}
          </div>

          <hr className="my-2" />

           // SUMMARY 
          
          <div>
            <h2 className="font-bold mb-2">
              Order summary
            </h2>

            <p>Icon: {chosenIcon}</p>
            <p>Size: {size.label}</p>
            <p>Nimbus (Halo): {nmb.label}</p>
            <p>Background: {bg.label}</p>
            <p>Raised borders: {pl.label}</p>
            <p>
              Embossing:{" "}
              {embossing.join(", ") || "None"}
            </p>
            <p>Board: {bd.label}</p>

            <hr className="my-2" />

            <label className="font-bold">
              Message to the master
            </label>

            <textarea
              className="text-sm border border-[var(--text)] rounded p-2 w-full"
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              placeholder="Write your message to the master or add reference images"
            />

            <label className="mt-2 inline-flex cursor-pointer items-center rounded border px-3 py-2 text-sm">
              📷 Attach photo

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setPhoto(
                    e.target.files?.[0] || null
                  )
                }
              />
            </label>

            {photo && (
              <p className="mt-2 text-sm">
                Selected: {photo.name}
              </p>
            )}

            <hr className="my-2" />

            <p className="font-bold">
              Total: ${total}
            </p>

            //SAVE 
            <button
              type="button"
              onClick={handleSave}
              className="bg-[var(--ui-accent)]
              border-2 border-[var(--text-accent)]
              text-[var(--text)] font-bold
              hover:bg-[var(--text-accent)]
              cursor-pointer px-4 py-2 rounded mt-2"
            >
              Save order
            </button>

            <Link
              href="/order/checkout"
              className="inline-block ml-2"
            >
              <button
                type="button"
                className="bg-[var(--ui-accent)]
                border-2 border-[var(--text-accent)]
                text-[var(--text)] font-bold
                hover:bg-[var(--text-accent)]
                cursor-pointer px-4 py-2 rounded mt-2"
              >
                Checkout
              </button>
            </Link>

            <hr className="my-2" />

            <p className="text-sm">
              *Prices are indicative and may vary based
              on specific requirements.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
*/

"use client";

import { useParams } from "next/navigation";
import { categories } from "../../data/categories";
import OrderForm from "../OrderForm";

export default function NewOrderPage() {
  const params = useParams<{ name?: string }>();
  const name = params?.name ? decodeURIComponent(params.name) : "";

  const category = categories.find((item) => item.name === name);

  if (!category) {
    return <div>No such category</div>;
  }

  return <OrderForm category={category} />;
}