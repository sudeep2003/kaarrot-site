// /pricing.json — the Kaarrot Form app (form.kaarrot.com) reads its plan prices,
// sale labels and feature lists from here. Built from the same formGroup the
// pricing page renders, so editing src/components/v2/pricing/data.ts updates both.
import type { APIRoute } from "astro";
import { formGroup } from "../components/v2/pricing/data";

/** "$5" → 5, "$4.99" → 4.99. */
const amount = (price: string) => {
  const n = Number(price.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n)) throw new Error(`Unreadable price "${price}" in pricing/data.ts`);
  return n;
};

export const GET: APIRoute = () => {
  const plans = Object.fromEntries(
    formGroup.plans
      .filter((plan) => plan.appId)
      .map((plan) => [
        plan.appId,
        {
          price: amount(plan.price),
          ...(plan.regularPrice && { regularPrice: amount(plan.regularPrice) }),
          ...(plan.regularPrice && plan.saleLabel && { saleLabel: plan.saleLabel }),
          ...(plan.regularPrice && plan.saleEndsAt && { saleEndsAt: plan.saleEndsAt }),
          tagline: plan.description,
          features: plan.features,
        },
      ]),
  );
  return new Response(JSON.stringify({ currency: "USD", plans }, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
