import { ai } from "./firebase.js";
import { getGenerativeModel, InferenceMode } from "firebase/ai";
import { maskText } from "./mask.js";

document.querySelector("#app").innerHTML = `
  <h1>Veil</h1>
  <textarea id="input" rows="6" style="width:100%" placeholder="Type something with personal details..."></textarea>
  <br><button id="send">Send</button>
  <h3>Masked (on-device)</h3><pre id="masked"></pre>
  <h3>Answer (cloud)</h3><pre id="answer"></pre>
  <p id="badge"></p>
`;

document.querySelector("#send").addEventListener("click", async () => {
  const input = document.querySelector("#input").value;
  const masked = await maskText(input);
  document.querySelector("#masked").textContent = masked.text;
  document.querySelector("#badge").textContent = `Masking: ${masked.source}`;
  document.querySelector("#answer").textContent = "Thinking...";
  try {
    const model = getGenerativeModel(ai, { mode: InferenceMode.ONLY_IN_CLOUD });
    const result = await model.generateContent(masked.text);
    document.querySelector("#answer").textContent = result.response.text();
  } catch (e) {
    document.querySelector("#answer").textContent = "Error: " + e.message;
  }
});