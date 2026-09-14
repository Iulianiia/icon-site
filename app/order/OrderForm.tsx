"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Diamond from "../../components/DiamondOrnament";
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
  {label: "default", price: 0},
  { label: "gold", price: 10 },
  { label: "ocher", price: 0 },
];

const backgrounds = [
  {label: "default", price: 0},
  { label: "gold", price: 20 },
  { label: "light ocher", price: 0 },
  { label: "ocher", price: 0 },
  { label: "malachite", price: 0 },
];

const polya = [
  { label: "default", price: 0},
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
  { label: "Default", key: "default", price: 0 },
  { label: "Nimbus (Halo)", key: "nimbus", price: 20 },
  { label: "Background", key: "background", price: 30 },
];

const board = [
  { label: "default", price: 0},
  { label: "with covcheg", price: 10 },
  { label: "without covcheg", price: 0 },
];

const customVariant = {
  id: "custom-variant",
  name: "Your variant",
  image: "/icons/your_variant.jpg",
};

type Props = {
  category: any;
  initialOrder?: any; // Order з OrderContext, якщо редагуємо існуюче
};

export default function OrderForm({ category, initialOrder }: Props) {
  const { saveOrder, updateOrder } = useOrder();
  const router = useRouter();

  const variants = [...(category.variants ?? []), customVariant];

  const defaultIcon =
    category.variants?.find(
      (variant: any) => variant.image === category.image
    )?.name ?? category.variants?.[0]?.name ?? null;

  const [chosenIcon, setChosenIcon] = useState<string | null>(
    initialOrder?.icon ?? defaultIcon
  );

  const [message, setMessage] = useState(initialOrder?.message ?? "");
  const [photo, setPhoto] = useState<File | null>(null);

  const [size, setSize] = useState(
    sizes.find((s) => s.label === initialOrder?.size?.label) ?? sizes[2]
  );
  const [bg, setBg] = useState(
    backgrounds.find((b) => b.label === initialOrder?.background?.label) ??
      backgrounds[0]
  );
  const [pl, setPl] = useState(
    polya.find((p) => p.label === initialOrder?.polya?.label) ?? polya[0]
  );
  const [bd, setBd] = useState(
    board.find((b) => b.label === initialOrder?.board?.label) ?? board[0]
  );
  const [nmb, setNmb] = useState(
    nimbus.find((n) => n.label === initialOrder?.nimbus?.label) ?? nimbus[0]
  );

  const [embossing, setEmbossing] = useState<string[]>(
    initialOrder?.embossing ?? []
  );

  const [isDefault, setIsDefault] = useState<boolean>(
    initialOrder?.isDefault ?? true
  );

  const toggleEmbossing = (key: string) => {
    setEmbossing((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const embossingTotal = embossing.reduce((sum, key) => {
    const option = embossingOptions.find((item) => item.key === key);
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
    const orderData = {
      category,
      icon: chosenIcon,
      size,
      nimbus: nmb,
      background: bg,
      polya: pl,
      board: bd,
      embossing,
      isDefault,
      message,
      photoName: photo?.name ?? initialOrder?.photoName ?? null,
      total,
    };

    if (initialOrder) {
      // редагуємо існуюче замовлення
      updateOrder(initialOrder.id, orderData);
      alert("Order updated!");
    } else {
      // створюємо нове
      const newOrder = {
        id: crypto.randomUUID(),
        ...orderData,
        createdAt: new Date().toISOString(),
      };
      saveOrder(newOrder);
      alert("Order saved!");
      router.push(`/order/edit/${newOrder.id}`);
    }
  };

  return (
    <main>
      <h1 className="text-4xl font-bold text-center">{category.name}</h1>

      <div className="grid grid-cols-[300px_1px_650px] gap-4 mx-20 mt-5 mb-20">
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-1 items-start">
          <h2 className="text-2xl font-bold text-center">Choose icon variant:</h2>
          <Diamond />
          <img
            src={
              variants.find((variant: any) => variant.name === chosenIcon)
                ?.image || category.image
            }
            alt={chosenIcon ?? ""}
            width={250}
            className="rounded-md object-cover"
          />
          <Diamond />
          <div className="grid grid-cols-4 gap-4">
            {variants.map((variant: any) => (
              <div
                key={variant.id}
                className="cursor-pointer flex flex-col items-center text-center"
                onClick={() => setChosenIcon(variant.name)}
              >
                <img src={variant.image} alt={variant.name} width={100} />
                {variant.id === customVariant.id && (
                  <span className="text-xs font-bold">{variant.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-l border-[var(--text)] h-full" />

        {/* RIGHT COLUMN */}
        <div className="flex flex-col mb-15 gap-3 bg-[var(--ui)] p-4 rounded-lg w-[650px]">
          <div className="flex flex-col gap-5">
            <p className="mx-4 text-sm font text-[var(--text-warning)]">
              If you choose an icon with fine details or several saints, the
              minimum size for such icons is 20x25!
            </p>
            <div className="flex items-center gap-4">
              <label className="font-bold mx-4">Size:</label>
              <select
                className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                value={size.label}
                onChange={(e) =>
                  setSize(sizes.find((item) => item.label === e.target.value) || sizes[0])
                }
              >
                {sizes.map((item) => (
                  <option key={item.label} value={item.label}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-start gap-4">
              <label className="mt-1 inline-flex items-center gap-2 font-bold mx-4">
                <input
                  type="checkbox"
                  checked={isDefault}
                  onChange={(e) => setIsDefault(e.target.checked)}
                />
                Default
              </label>
              <p className="text-sm max-w-[400px]">
                If "Default" is checked, the icon will look exactly as shown
                in the catalog picture and only the size can be chosen. Uncheck
                it to customize the Nimbus, Background, Raised borders,
                Board and Embossing — the icon will then differ from the
                catalog picture.
              </p>
            </div>

            <div
              className={`flex flex-col gap-5 ${
                isDefault ? "opacity-50 blur-[1px] pointer-events-none select-none" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <label className="font-bold mx-4">Nimbus (Halo):</label>
                <select
                  className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                  value={nmb.label}
                  disabled={isDefault}
                  onChange={(e) =>
                    setNmb(nimbus.find((item) => item.label === e.target.value) || nimbus[0])
                  }
                >
                  {nimbus.map((item) => (
                    <option key={item.label} value={item.label}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-4">
                <label className="font-bold mx-4">Background:</label>
                <select
                  className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                  value={bg.label}
                  disabled={isDefault}
                  onChange={(e) =>
                    setBg(
                      backgrounds.find((item) => item.label === e.target.value) ||
                        backgrounds[0]
                    )
                  }
                >
                  {backgrounds.map((item) => (
                    <option key={item.label} value={item.label}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-4">
                <label className="font-bold mx-4">Raised borders (polya):</label>
                <select
                  className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                  value={pl.label}
                  disabled={isDefault}
                  onChange={(e) =>
                    setPl(polya.find((item) => item.label === e.target.value) || polya[0])
                  }
                >
                  {polya.map((item) => (
                    <option key={item.label} value={item.label}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-4">
                <label className="font-bold mx-4">Board (covcheg):</label>
                <select
                  className="w-[400px] p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)]"
                  value={bd.label}
                  disabled={isDefault}
                  onChange={(e) =>
                    setBd(board.find((item) => item.label === e.target.value) || board[0])
                  }
                >
                  {board.map((item) => (
                    <option key={item.label} value={item.label}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold">Embossing</label>
                {embossingOptions.map((option) => (
                  <div key={option.key} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={embossing.includes(option.key)}
                      disabled={isDefault}
                      onChange={() => toggleEmbossing(option.key)}
                    />
                    <span>{option.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <hr className="my-2" />

          <div>
            <h2 className="font-bold mb-2">Order summary</h2>
           
            <p>Icon: {chosenIcon}</p>
            <p>Size: {size.label}</p>
           
               { !isDefault ? (
              <>
                <p>Nimbus (Halo): {nmb.label}</p>
                <p>Background: {bg.label}</p>
                <p>Raised borders: {pl.label}</p>
                <p>Embossing: {embossing.join(", ") || "None"}</p>
                <p>Board: {bd.label}</p>
              </>
            ) : (
              <p>Default configuration</p>
            )}
            <hr className="my-2" />

            {chosenIcon === customVariant.name && (
              <p className="text-sm text-[var(--text-warning)] bg-[var(--ui-accent)] border border-[var(--text-warning)] rounded p-2">
                Please describe the icon you would like and attach reference
                images below, so the master can create your custom variant.
              </p>
            )}

            <label className="font-bold">Message to the master</label>
            <textarea
              className="text-sm border border-[var(--text)] rounded p-2 w-full"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message to the master or add reference images"
            />

            <label className="mt-2 inline-flex cursor-pointer items-center rounded border px-3 py-2 text-sm">
              📷 Attach photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setPhoto(e.target.files?.[0] || null)}
              />
            </label>

            {photo && <p className="mt-2 text-sm">Selected: {photo.name}</p>}
            {!photo && initialOrder?.photoName && (
              <p className="mt-2 text-sm opacity-70">
                Previously attached: {initialOrder.photoName}
              </p>
            )}

            <hr className="my-2" />

            <p className="font-bold">Total: ${total}</p>

            <button
              type="button"
              onClick={handleSave}
              className="bg-[var(--ui-accent)] border-2 border-[var(--text-accent)] text-[var(--text)] font-bold hover:bg-[var(--text-accent)] cursor-pointer px-4 py-2 rounded mt-2"
            >
              {initialOrder ? "Update order" : "Save order"}
            </button>

            <Link href="/order/checkout" className="inline-block ml-2">
              <button
                onClick={handleSave}
                type="button"
                className="bg-[var(--ui-accent)] border-2 border-[var(--text-accent)] text-[var(--text)] font-bold hover:bg-[var(--text-accent)] cursor-pointer px-4 py-2 rounded mt-2"
              >
                Checkout
              </button>
            </Link>

            <hr className="my-2" />
            <p className="text-sm">
              *Prices are indicative and may vary based on specific requirements.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}