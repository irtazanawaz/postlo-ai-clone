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
  fontFamily: "var(--font-sans)",
  padding: "8px 16px 7px",
  background: "linear-gradient(106.53deg, var(--color-purple) 0%, var(--color-purple-dark) 100%)",
  borderRadius: 9,
  color: "#fff",
};

const btnGhost: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  padding: "8px 16px 7px",
  background: "rgba(168,170,174,0.16)",
  borderRadius: 6,
  color: "var(--color-off-white)",
};

const CurrentPlanPanel = () => {
  const plan = PLAN_META[CURRENT_PLAN];
  const price = PRICING_PLANS[CURRENT_PLAN].m;

  return (
    <div
      className="overflow-hidden flex flex-col"
      style={{
        background: "var(--color-surface-800)",
        boxShadow: "0px 4px 20px rgba(15,20,34,0.4)",
        borderRadius: 6,
      }}
    >
      <div className="px-6 pt-5 pb-10">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 18,
            fontWeight: 500,
            lineHeight: "24px",
            color: "var(--color-text-soft)",
          }}
        >
          Current Plan
        </p>
      </div>

      <div className="px-6 pb-5 flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 15,
                fontWeight: 600,
                color: "var(--color-text-soft)",
              }}
            >
              Your Current Plan is {plan.label}
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 15,
                color: "var(--color-text-soft)",
                marginTop: 4,
              }}
            >
              {plan.desc}
            </p>
          </div>

          <div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 15,
                color: "var(--color-text-soft)",
              }}
            >
              Active until Dec 09, 2026
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 15,
                color: "var(--color-text-soft)",
                marginTop: 3,
              }}
            >
              We will send you a notification upon Subscription expiration
            </p>
          </div>

          <div className="flex items-center gap-3">
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 15,
                fontWeight: 500,
                color: "var(--color-text-soft)",
              }}
            >
              ${price} Per Month
            </p>
            <span
              className="text-[11px] font-semibold"
              style={{
                padding: "5px 10px",
                background: "#7367F029",
                borderRadius: 4,
                color: "#7367F0",
              }}
            >
              {price === 0 ? "Free" : "Popular"}
            </span>
          </div>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "var(--color-text-soft)",
            }}
          >
            {plan.period}
          </p>
        </div>

        <div className="flex flex-col gap-5 py-8">
          <div
            className="rounded-md px-3.5 py-2.5 text-[#FF9F43]"
            style={{ background: "#FF9F4329" }}
          >
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 15,
                paddingBottom: 3,
              }}
            >
              We need your attention!
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 15 }}>
              Your plan requires update
            </p>
          </div>

          <div className="text-[var(--color-text-soft)]">
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 15 }}>
                Days
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 15 }}>
                24 of 30 Days
              </p>
            </div>
            <div
              className="h-1.5 overflow-hidden"
              style={{ background: "var(--color-input-border)", borderRadius: 30 }}
            >
              <div
                className="h-full"
                style={{
                  width: "80%",
                  background: "#7367F0",
                  boxShadow: "0px 2px 4px rgba(15,20,34,0.4)",
                  borderRadius: 30,
                }}
              />
            </div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 15,
                marginTop: 6,
              }}
            >
              6 days remaining until your plan requires update
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            className="flex justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90"
            style={btnPrimary}
          >
            Save Changes
          </button>
          <button
            className="flex items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80"
            style={btnGhost}
          >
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
    <div
      className="overflow-hidden border border-[var(--color-border)]"
      style={{
        background: "var(--color-surface-800)",
        boxShadow: "0px 4px 20px rgba(15,20,34,0.4)",
        borderRadius: 12,
      }}
    >
      <div className="px-6 py-5">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 18,
            fontWeight: 500,
            lineHeight: "24px",
            color: "var(--color-text-soft)",
          }}
        >
          Payment Methods
        </p>
      </div>
      <div className="px-6 pb-5 grid grid-cols-1 gap-6">
        <div>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 15,
              fontWeight: 500,
              color: "var(--color-text-soft)",
              marginBottom: 12,
            }}
          >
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
            className="flex justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90"
            style={btnPrimary}
          >
            Save Changes
          </button>
          <button
            className="flex items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80"
            style={btnGhost}
          >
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
          className="flex items-center gap-2 text-[13px] font-semibold cursor-pointer transition-all px-4 py-2 rounded-lg"
          style={{
            fontFamily: "var(--font-sans)",
            background: yearly
              ? "color-mix(in srgb,var(--color-purple) 15%,transparent)"
              : "var(--color-border)",
            border: "1px solid var(--color-input-border)",
            color: yearly ? "var(--color-purple-soft)" : "var(--color-muted3)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = yearly
              ? "color-mix(in srgb,var(--color-purple) 25%,transparent)"
              : "var(--color-hover-subtle)";
            e.currentTarget.style.borderColor = yearly
              ? "color-mix(in srgb,var(--color-purple) 40%,transparent)"
              : "var(--color-border2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = yearly
              ? "color-mix(in srgb,var(--color-purple) 15%,transparent)"
              : "var(--color-border)";
            e.currentTarget.style.borderColor = "var(--color-input-border)";
          }}
        >
          {yearly ? "Yearly billing" : "Monthly billing"}
        </button>
      </div>
      <PricingCards yearly={yearly} showAssurances={false} />
    </div>
  );
}
