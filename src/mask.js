import { ai } from "./firebase.js";
import { getGenerativeModel, InferenceMode } from "firebase/ai";

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/g;
const PHONE = /(\+?\d[\d\s-]{7,}\d)/g;

export function maskWithRegex(text) {
  return text.replace(EMAIL, "[EMAIL]").replace(PHONE, "[PHONE]");
}

export async function maskText(text) {
  const regexMasked = maskWithRegex(text);
  try {
    const model = getGenerativeModel(ai, { mode: InferenceMode.ONLY_ON_DEVICE });
    const prompt = `Replace personal names, home addresses and ID numbers in the text below with [NAME], [ADDRESS] and [ID]. Keep everything else unchanged. Reply with only the rewritten text.\n\nText:\n${regexMasked}`;
    const result = await model.generateContent(prompt);
    return { text: result.response.text(), source: "on-device" };
  } catch (e) {
    return { text: regexMasked, source: "regex only", error: e.message };
  }
}