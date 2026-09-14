"use client";

import { useState, FormEvent } from "react";
import { useOrder } from "@/context/OrderContext";
import Link from "next/link";
import { categories } from "../../data/categories";
import OrnamentDivider from "../../../components/Ornament";
import { Leaf, Gem, Layers, Egg } from "lucide-react";
import { countries } from "../../data/countries";

const emptyCustomer = {
  firstName: "",
  lastName: "",
  email: "",
  emailExtra: "",
  phone: "",
  phoneExtra: "",
  country: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  region: "",
  postalCode: "",
};

const materials = [
  {
    icon: Leaf,
    title: "100% natural materials",
    text: "Icons are painted exclusively with natural materials, with no synthetic substitutes.",
  },
  {
    icon: Gem,
    title: "Stone-ground pigments",
    text: "Pigments are hand-ground with a stone on glass — the way iconographers have done it for centuries.",
  },
  {
    icon: Layers,
    title: "Gelatin-sized canvas",
    text: "The canvas (pavoloka) is sized with gelatin for strength and durability of the base.",
  },
  {
    icon: Egg,
    title: "Egg tempera",
    text: "Paints are mixed with egg yolk — the classic icon-painting tempera technique.",
  },
];

export default function OrderCheckoutPage() {
  const { order, updateOrder } = useOrder() || {};

  const otherCategories = categories.filter(
    (c) => c.name !== order?.category?.name
  );

  const iconImage =
    order?.category?.variants?.find((v: any) => v.name === order.icon)
      ?.image || order?.category?.image || null;

  const [customer, setCustomer] = useState(emptyCustomer);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateCustomer = (field: keyof typeof emptyCustomer, value: string) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order: {
            category: order?.category?.name ?? null,
            icon: order?.icon ?? null,
            size: order?.size?.label ?? null,
            nimbus: order?.nimbus?.label ?? null,
            background: order?.background?.label ?? null,
            polya: order?.polya?.label ?? null,
            board: order?.board?.label ?? null,
            embossing: order?.embossing?.join(", ") || "None",
            isDefault: order?.isDefault ?? null,
            message: order?.message ?? "",
            photoName: order?.photoName ?? null,
            iconImage,
            total: order?.total ?? null,
          },
          customer,
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      if (order?.id) updateOrder(order.id, { status: "submitted" });
      setSubmitted(true);
      alert("Order submitted! The iconographer will contact you shortly.");
    } catch (e) {
      console.error(e);
      alert("Something went wrong while submitting the order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 md:px-15 py-10 flex flex-col gap-12">
      {/* HEADER */}
      <div className="text-center flex flex-col items-center gap-2">
        <h1 className="text-4xl font-bold">Checkout</h1>
        <p className="max-w-2xl text-sm opacity-80">
          Once submitted, your order will be sent directly to the
          iconographer. She will contact you shortly to discuss the
          details of your order, payment, and delivery.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* LEFT: SUMMARY + FORM */}
        <div className="flex-1 flex flex-col gap-3">
          <div className="rounded-lg bg-[var(--ui)] p-4 flex items-start justify-between gap-4">
            <div>
                <h2 className="font-bold mb-2">Your order</h2>
                <p><strong>Category:</strong> {order?.category?.name || "N/A"}</p>
                <p><strong>Icon:</strong> {order?.icon || "N/A"}</p>
                <p><strong>Size:</strong> {order?.size?.label || "N/A"}</p>
                <p><strong>Nimbus:</strong>{" "}{order?.nimbus?.label || "N/A"}  </p>
                <p><strong>Background:</strong>{" "}{order?.background?.label || "N/A"}</p>
                <p><strong>Raised borders:</strong>{" "}{order?.polya?.label || "N/A"}</p>
                <p><strong>Board:</strong>{" "}{order?.board?.label || "N/A"}</p>
                <p>
                <strong>Embossing:</strong>{" "}
                {order?.embossing?.length ? order.embossing.join(", ") : "N/A"}
                </p>
                <p><strong>Message:</strong> {order?.message || "N/A"}</p>
                <p><strong>Photo:</strong> {order?.photoName || "N/A"}</p>
                <p className="font-bold mt-2">
                Total: {order?.total ? `$${order.total}` : "N/A"}
                </p>
            </div>

            {order?.category && (
                <img
                src={iconImage}
                alt={order.icon ?? order.category.name}
                className="w-24 h-24 object-cover rounded-md shrink-0"
                />
            )}
            </div>

          <hr className="my-2 border-[var(--text)]/20" />

          <h2 className="font-bold">Contact details</h2>
          <p className="text-xs opacity-70 -mt-2">
            Fields marked with * are required.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            noValidate={false}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                id="firstName"
                label="First name"
                placeholder="Your first name"
                value={customer.firstName}
                onChange={(v) => updateCustomer("firstName", v)}
                required
              />
              <Field
                id="lastName"
                label="Last name"
                placeholder="Your last name"
                value={customer.lastName}
                onChange={(v) => updateCustomer("lastName", v)}
                required
              />
              <Field
                id="email"
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={customer.email}
                onChange={(v) => updateCustomer("email", v)}
                required
              />
              <Field
                id="emailExtra"
                label="Email (extra)"
                type="email"
                placeholder="alternative@example.com"
                value={customer.emailExtra}
                onChange={(v) => updateCustomer("emailExtra", v)}
              />
              <Field
                id="phone"
                label="Phone number"
                type="tel"
                placeholder="+1..."
                value={customer.phone}
                onChange={(v) => updateCustomer("phone", v)}
                required
              />
              <Field
                id="phoneExtra"
                label="Phone number (extra)"
                type="tel"
                placeholder="+1..."
                value={customer.phoneExtra}
                onChange={(v) => updateCustomer("phoneExtra", v)}
              />

              <SelectField
                id="country"
                label="Country"
                placeholder="Select your country"
                options={countries}
                value={customer.country}
                onChange={(v) => updateCustomer("country", v)}
                required
              />
              <Field
                id="city"
                label="City"
                placeholder="Your city"
                value={customer.city}
                onChange={(v) => updateCustomer("city", v)}
                required
              />

              <Field
                id="addressLine1"
                label="Address line 1"
                placeholder="Street address, house/apartment number"
                className="sm:col-span-2"
                value={customer.addressLine1}
                onChange={(v) => updateCustomer("addressLine1", v)}
                required
              />
              <Field
                id="addressLine2"
                label="Address line 2"
                placeholder="Apartment, suite, unit, building (optional)"
                className="sm:col-span-2"
                value={customer.addressLine2}
                onChange={(v) => updateCustomer("addressLine2", v)}
              />

              <Field
                id="region"
                label="State / Province / Region"
                placeholder="If applicable"
                value={customer.region}
                onChange={(v) => updateCustomer("region", v)}
              />
              <Field
                id="postalCode"
                label="Postal code"
                placeholder="If applicable"
                value={customer.postalCode}
                onChange={(v) => updateCustomer("postalCode", v)}
              />
            </div>

            <button
              type="submit"
              className="bg-[var(--ui-accent)] border-2 border-[var(--text-accent)]
              text-[var(--text)] font-bold hover:bg-[var(--text-accent)]
              cursor-pointer px-4 py-2 rounded mt-2 self-start disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={submitting || submitted}
            >
              {submitted ? "Order submitted" : submitting ? "Submitting..." : "Submit order"}
            </button>
          </form>
        </div>

       {/* RIGHT: MATERIALS INFO */}
    <div className="w-full lg:w-[320px] flex flex-col gap-4">
        <h2 className="font-bold text-lg text-center">About our icons</h2>

        <div className="flex flex-col gap-3">
            {materials.map((m) => {
            const Icon = m.icon;
            return (
                <div
                key={m.title}
                className="flex items-start gap-3 bg-[var(--ui)] rounded-lg p-3"
                >
                <div className="shrink-0 w-9 h-9 rounded-full bg-[var(--ui-accent)] flex items-center justify-center">
                    <Icon size={18} strokeWidth={1.5} className="text-[var(--text)]" />
                </div>
                <div>
                    <p className="font-bold text-sm">{m.title}</p>
                    <p className="text-xs opacity-80">{m.text}</p>
                </div>
                </div>
            );
            })}
        </div>
        </div>
        </div>

      <div className="scale-125 self-center">
        <OrnamentDivider />
      </div>

      {/* PROCESS VIDEO */}
      <section className="flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold text-center">
          How an icon is made
        </h2>
        <p className="max-w-2xl text-sm text-center opacity-80">
          A short video of the process — from preparing the board and
          grinding pigments to the final brushstroke.
        </p>

        <video
        controls
        className="w-full max-w-sm rounded-lg bg-black mx-auto"
        poster="/process-poster.jpg"
        >
        <source src="/videos/process.mp4" type="video/mp4" />
        Your browser does not support video playback.
        </video>
      </section>

      <div className="scale-125 self-center">
        <OrnamentDivider />
      </div>

      {/* OTHER ICONS */}
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center">
          You might also like
        </h2>

        <div className="flex gap-6 grid grid-cols-5 pb-2 justify-center flex-wrap">
          {otherCategories.map((c) => (
            <Link
              key={c.name}
              href={`/order/${encodeURIComponent(c.name)}`}
              className="flex flex-col items-center gap-2 w-[140px] shrink-0 group"
            >
              <img
                src={c.image}
                alt={c.name}
                width={120}
                height={120}
                className="rounded-md object-cover group-hover:opacity-80 transition"
              />
              <p className="text-sm font-bold text-center group-hover:text-[var(--text-accent)]">
                {c.name}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

function Field({
  id,
  label,
  placeholder,
  type = "text",
  className = "",
  value,
  onChange,
  required = false,
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  className?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="text-sm font-bold">
        {label}
        {required && <span className="text-[var(--text-warning)]"> *</span>}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)] w-full"
      />
    </div>
  );
}

function SelectField({
  id,
  label,
  placeholder,
  options,
  className = "",
  value,
  onChange,
  required = false,
}: {
  id: string;
  label: string;
  placeholder: string;
  options: string[];
  className?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="text-sm font-bold">
        {label}
        {required && <span className="text-[var(--text-warning)]"> *</span>}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="p-2 rounded bg-[var(--ui-accent)] border border-[var(--text)] w-full"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}