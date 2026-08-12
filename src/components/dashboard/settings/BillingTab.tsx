"use client";

import { useState } from "react";
import CommonInput from "./CommonInput";
import PricingCards from "@/components/marketing/pricing/PricingCards";
import { PRICING_PLANS } from "@/lib/landing-constants";
import RadioOption from "@/components/ui/RadioOption";
import Toggle from "@/components/ui/Toggle";
import PaymentCard from "./PaymentCard";

type PlanKey = "starter" | "creator" | "agency";
const CURRENT_PLAN: PlanKey = "starter";

const PLAN_META: Record<
  PlanKey,
  { label: string; desc: string; period: string }
> = {
  starter: {
    label: "Starter",
    period: "Standard plan for small to medium businesses",
    desc: "A simple start for everyone",
  },
  creator: {
    label: "Creator",
    period: "Billed monthly",
    desc: "For serious content creators who want to grow faster and stop wasting time reposting.",
  },
  agency: {
    label: "Agency",
    period: "Billed monthly",
    desc: "For agencies and power users managing multiple brands and clients under one roof.",
  },
};

const SAVED_CARDS = [
  {
    id: "1",
    brand: "mastercard",
    name: "Tom McBride",
    last4: "9856",
    expiry: "12/26",
    primary: true,
  },
  {
    id: "2",
    brand: "visa",
    name: "Mildred Wagner",
    last4: "5823",
    expiry: "10/27",
    primary: false,
  },
];

const btnPrimary: React.CSSProperties = {
  background:
    "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
};

const CurrentPlanPanel = () => {
  const plan = PLAN_META[CURRENT_PLAN];
  const price = PRICING_PLANS[CURRENT_PLAN].m;

  return (
    <div className="overflow-hidden flex flex-col bg-surface-800 shadow-[0px_0px_1.5px_rgba(15,20,34,0.4)] rounded-sm">
      <div className="px-6 pt-5 pb-10">
        <p className="font-sans text-[18px] font-medium leading-6 text-text-soft">
          Current Plan
        </p>
      </div>

      <div className="px-6 pb-5 flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <div>
            <p className="font-sans text-[15px] font-semibold text-text-soft">
              Your Current Plan is {plan.label}
            </p>
            <p className="font-sans text-[15px] text-text-soft mt-1">
              {plan.desc}
            </p>
          </div>

          <div>
            <p className="font-sans text-[15px] text-text-soft">
              Active until Dec 09, 2026
            </p>
            <p className="font-sans text-[15px] text-text-soft mt-0.75">
              We will send you a notification upon Subscription expiration
            </p>
          </div>

          <div className="flex items-center gap-3">
            <p className="font-sans text-[15px] font-medium text-text-soft">
              ${price} Per Month
            </p>
            <span className="text-[11px] font-semibold py-1.25 px-2.5 bg-[#7367F029] rounded-[4px] text-[#7367F0]">
              {price === 0 ? "Free" : "Popular"}
            </span>
          </div>

          <p className="font-sans text-[13px] text-text-soft">{plan.period}</p>
        </div>

        <div className="flex flex-col gap-5 py-8">
          <div className="rounded-md px-3.5 py-2.5 text-[#FF9F43] bg-[#FF9F4329]">
            <p className="font-sans text-[15px] pb-0.75">
              We need your attention!
            </p>
            <p className="font-sans text-[15px]">Your plan requires update</p>
          </div>

          <div className="text-text-soft">
            <div className="flex items-center justify-between mb-3">
              <p className="font-sans text-[15px]">Days</p>
              <p className="font-sans text-[15px]">24 of 30 Days</p>
            </div>
            <div className="h-1.5 overflow-hidden bg-input-border rounded-[30px]">
              <div className="h-full w-4/5 bg-[#7367F0] shadow-[0px_2px_4px_rgba(15,20,34,0.4)] rounded-[30px]" />
            </div>
            <p className="font-sans text-[15px] mt-1.5">
              6 days remaining until your plan requires update
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            className="flex justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 font-sans pt-2 px-4 pb-1.75 rounded-[9px] text-on-primary"
            style={btnPrimary}
          >
            Save Changes
          </button>
          <button className="flex items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 font-sans pt-2 px-4 pb-1.75 bg-[rgba(168,170,174,0.16)] rounded-sm text-off-white">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const PaymentMethodsPanel = () => {
  const [method, setMethod] = useState<"card" | "paypal">("card");
  const [cardForm, setCardForm] = useState({
    number: "",
    name: "",
    exp: "",
    cvv: "",
  });
  const [saveCard, setSaveCard] = useState(false);

  const set = (k: keyof typeof cardForm) => (v: string) =>
    setCardForm((prev) => ({ ...prev, [k]: v }));

  return (
    <div className="overflow-hidden bg-surface-800 shadow-[0px_0px_1.5px_rgba(15,20,34,0.4)] rounded-sm">
      <div className="px-6 py-5">
        <p className="font-sans text-[18px] font-medium leading-6 text-text-soft">
          Payment Methods
        </p>
      </div>
      <div className="px-6 pb-5 grid grid-cols-1 gap-6">
        <div>
          <p className="font-sans text-[15px] font-medium text-text-soft mb-3">
            My Card
          </p>
          <div className="flex flex-col gap-3">
            {SAVED_CARDS.map((card) => (
              <PaymentCard
                key={card.id}
                brand={card.brand as "mastercard" | "visa"}
                name={card.name}
                last4={card.last4}
                expiry={card.expiry}
                primary={card.primary}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="px-6 pb-5 flex flex-col gap-5">
        <div className="flex items-center gap-5">
          <RadioOption
            label="Credit/Debit/ATM Card"
            value="card"
            checked={method === "card"}
            onChange={(v) => setMethod(v as "card" | "paypal")}
          />
          <RadioOption
            label="PayPal account"
            value="paypal"
            checked={method === "paypal"}
            onChange={(v) => setMethod(v as "card" | "paypal")}
          />
        </div>

        <>
          <CommonInput
            label="Card Number"
            value={cardForm.number}
            onChange={set("number")}
            placeholder="7563 4592 4863 9328"
          />
          <div className="grid grid-cols-3 gap-3">
            <CommonInput
              label="Name"
              value={cardForm.name}
              onChange={set("name")}
              placeholder="Name"
            />
            <CommonInput
              label="EXP. Date"
              value={cardForm.exp}
              onChange={set("exp")}
              placeholder="MM/YY"
            />
            <CommonInput
              label="CVV"
              value={cardForm.cvv}
              onChange={set("cvv")}
              placeholder="455"
            />
          </div>
          <Toggle
            checked={saveCard}
            onChange={setSaveCard}
            label="Save card for future billing?"
          />
        </>

        <div className="flex items-center gap-3 pt-3">
          <button
            className="flex justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 font-sans pt-2 px-4 pb-1.75 rounded-[9px] text-on-primary"
            style={btnPrimary}
          >
            Save Changes
          </button>
          <button className="flex items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 font-sans pt-2 px-4 pb-1.75 bg-[rgba(168,170,174,0.16)] rounded-sm text-off-white">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default function BillingTab() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <CurrentPlanPanel />
        <PaymentMethodsPanel />
      </div>
      <div className="flex justify-end">
        <button
          onClick={() => setYearly((v) => !v)}
          className={`flex items-center gap-2 text-[13px] font-semibold cursor-pointer transition-all px-4 py-2 rounded-lg font-sans border border-input-border ${
            yearly
              ? "bg-[color-mix(in_srgb,var(--color-primary)_15%,transparent)] text-primary-soft hover:bg-[color-mix(in_srgb,var(--color-primary)_25%,transparent)] hover:border-[color-mix(in_srgb,var(--color-primary)_40%,transparent)]"
              : "bg-border text-muted3 hover:bg-(--color-hover-subtle) hover:border-border2"
          }`}
        >
          {yearly ? "Yearly billing" : "Monthly billing"}
        </button>
      </div>
      <PricingCards yearly={yearly} showAssurances={false} />
    </div>
  );
}
