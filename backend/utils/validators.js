import { z } from "zod";

export const INDIAN_PHONE_REGEX = /^(?:\+91|91|0)?[6-9]\d{9}$/;
export const INDIAN_PIN_REGEX = /^[1-9][0-9]{5}$/;

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(6).max(128),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const addressSchema = z.object({
  label: z.enum(["home", "work", "other"]).default("home"),
  fullName: z.string().min(2).max(80),
  phone: z.string().regex(INDIAN_PHONE_REGEX, "Invalid Indian phone number"),
  line1: z.string().min(3).max(200),
  line2: z.string().max(200).optional().default(""),
  city: z.string().min(2).max(80),
  state: z.string().min(2).max(80),
  pincode: z.string().regex(INDIAN_PIN_REGEX, "Invalid 6-digit Indian PIN code"),
  isDefault: z.boolean().optional().default(false),
});

export const onboardingSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  phone: z.string().regex(INDIAN_PHONE_REGEX, "Invalid Indian phone number"),
  address: addressSchema.optional(),
});

/**
 * Lightweight Indian PIN prefix -> state/city hint for instant autofill.
 * Falls back to India Post public API when online.
 */
const PIN_PREFIX_MAP = {
  "11": { city: "New Delhi", state: "Delhi" },
  "12": { city: "Gurugram", state: "Haryana" },
  "14": { city: "Ludhiana", state: "Punjab" },
  "16": { city: "Chandigarh", state: "Chandigarh" },
  "20": { city: "Noida", state: "Uttar Pradesh" },
  "22": { city: "Lucknow", state: "Uttar Pradesh" },
  "30": { city: "Jaipur", state: "Rajasthan" },
  "38": { city: "Ahmedabad", state: "Gujarat" },
  "40": { city: "Mumbai", state: "Maharashtra" },
  "41": { city: "Pune", state: "Maharashtra" },
  "44": { city: "Nagpur", state: "Maharashtra" },
  "45": { city: "Indore", state: "Madhya Pradesh" },
  "50": { city: "Hyderabad", state: "Telangana" },
  "56": { city: "Bengaluru", state: "Karnataka" },
  "60": { city: "Chennai", state: "Tamil Nadu" },
  "68": { city: "Kochi", state: "Kerala" },
  "70": { city: "Kolkata", state: "West Bengal" },
  "75": { city: "Bhubaneswar", state: "Odisha" },
  "80": { city: "Patna", state: "Bihar" },
};

export async function lookupPincode(pincode) {
  if (!INDIAN_PIN_REGEX.test(pincode)) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    const data = await res.json();
    if (Array.isArray(data) && data[0]?.Status === "Success" && data[0].PostOffice?.length) {
      const po = data[0].PostOffice[0];
      return { city: po.District || po.Block || "", state: po.State || "" };
    }
  } catch {
    // Fallback to prefix map
  }
  return PIN_PREFIX_MAP[pincode.slice(0, 2)] || { city: "", state: "" };
}
