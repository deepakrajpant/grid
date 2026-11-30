import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword,
  signInWithPopup, signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  doc, getDocFromServer, getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD_JxMqTdYiW2DF8lgAlojh1quO32M0CuI",
  authDomain: "dream-japan-9cad8.firebaseapp.com",
  projectId: "dream-japan-9cad8",
  storageBucket: "dream-japan-9cad8.firebasestorage.app",
  messagingSenderId: "587561440248",
  appId: "1:587561440248:web:5a97ae4d2366e3b5583c0d",
  measurementId: "G-V3M5626QM5"
};
const ADMIN_EMAIL = "deepakrajpant978@gmail.com";
const REVIEW_PATH = "users/3GN2y4IQeGeXouV6hM41dqEw55e2/resultReviews/set_7";
const GROUP = "jftdecjanset";
const SECTION_KEYS = new Map([
  ["Script & Vocabulary", "sv"],
  ["Conversation & Expression", "ce"],
  ["Listening Comprehension", "lc"],
  ["Reading Comprehension", "rc"]
]);
const ANSWERS = ["A", "B", "C", "D"];

const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
const reviewRef = doc(getFirestore(app), REVIEW_PATH);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

const byId = (id) => document.getElementById(id);
const status = byId("status");
const login = byId("login");
const password = byId("password");
const actions = byId("actions");
const load = byId("load");
const questions = byId("questions");
const review = byId("review");
const logout = byId("logout");
let reviewData = null;
let questionData = null;
let sessionVersion = 0;

function showStatus(message, error = false) {
  status.textContent = message;
  status.dataset.error = String(error);
}

function describeError(error) {
  const messages = {
    "permission-denied": "Firestore ले यो document पढ्ने अनुमति दिएन।",
    "auth/invalid-credential": "Email वा password मिलेन।",
    "auth/popup-closed-by-user": "Google sign-in बन्द भयो।",
    "auth/popup-blocked": "Google sign-in popup browser ले बन्द गर्‍यो।",
    "auth/unauthorized-domain": "यो domain Firebase Authentication मा authorized छैन।",
    "unavailable": "Firestore सँग जोडिन सकेन। इन्टरनेट जाँच गरेर फेरि प्रयास गर्नुहोस्।"
  };
  return messages[error.code] || error.message || "फेरि प्रयास गर्नुहोस्।";
}

function isAdmin(user) {
  return user?.email === ADMIN_EMAIL && user.emailVerified;
}

function clearExport() {
  reviewData = null;
  questionData = null;
  review.disabled = true;
  questions.disabled = true;
}

function makeQuestions(data) {
  const rows = [];
  if (!Array.isArray(data.sections)) return null;

  for (const section of data.sections) {
    if (!Array.isArray(section?.items)) return null;
    if (section.items.length === 0) continue;
    const key = SECTION_KEYS.get(section.name) ?? SECTION_KEYS.get(section.short);
    if (!key) return null;

    for (const item of section.items) {
      const options = item?.o;
      const answer = item?.correctAns;
      if (
        typeof item?.q !== "string" || !item.q.trim() ||
        !Array.isArray(options) || !Number.isInteger(answer) ||
        !ANSWERS[answer] || typeof options[answer] !== "string" || !options[answer].trim() ||
        ![0, 1, 2].every(index => typeof options[index] === "string" && options[index].trim())
      ) return null;

      rows.push({
        set: 1,
        section: key,
        question: item.q,
        passage: item.p ?? "",
        image: item.img ?? "",
        audio: item.au ?? "",
        answer: ANSWERS[answer],
        A: options[0],
        B: options[1],
        C: options[2],
        D: options[3] ?? "",
        explanation: item.explanation ?? ""
      });
    }
  }
  return rows.length ? { group: GROUP, questions: rows } : null;
}

function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], {
    type: "application/json;charset=utf-8"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

onAuthStateChanged(auth, (user) => {
  sessionVersion += 1;
  clearExport();
  load.disabled = false;
  login.hidden = Boolean(user);
  actions.hidden = !user;
  load.hidden = !isAdmin(user);
  questions.hidden = load.hidden;
  review.hidden = load.hidden;
  if (isAdmin(user)) showStatus("Set 7 को review पढ्न Load Set 7 थिच्नुहोस्।");
  else if (user) showStatus("Verified Dream Japan admin account बाट sign in गर्नुहोस्।", true);
  else showStatus("Dream Japan admin account बाट sign in गर्नुहोस्।");
}, (error) => showStatus(describeError(error), true));

async function authenticate(signIn) {
  const controls = [...login.elements];
  controls.forEach(control => { control.disabled = true; });
  showStatus("Sign-in हुँदैछ…");
  try {
    await signIn();
  } catch (error) {
    showStatus(describeError(error), true);
  } finally {
    password.value = "";
    controls.forEach(control => { control.disabled = false; });
  }
}

login.addEventListener("submit", (event) => {
  event.preventDefault();
  void authenticate(() => signInWithEmailAndPassword(auth, byId("email").value.trim(), password.value));
});
byId("google").addEventListener("click", () => {
  void authenticate(() => signInWithPopup(auth, provider));
});
logout.addEventListener("click", async () => {
  try { await signOut(auth); }
  catch (error) { showStatus(describeError(error), true); }
});

load.addEventListener("click", async () => {
  if (!isAdmin(auth.currentUser)) return;
  const startedIn = sessionVersion;
  clearExport();
  load.disabled = true;
  showStatus("Firestore बाट Set 7 पढ्दै…");
  try {
    const snapshot = await getDocFromServer(reviewRef);
    if (startedIn !== sessionVersion) return;
    if (!snapshot.exists()) {
      showStatus("यो विद्यार्थीको Set 7 review document भेटिएन।", true);
      return;
    }
    reviewData = snapshot.data();
    questionData = makeQuestions(reviewData);
    review.disabled = false;
    questions.disabled = !questionData;
    if (questionData) showStatus(`${questionData.questions.length} प्रश्न डाउनलोड गर्न तयार छन्।`);
    else showStatus("Review JSON तयार छ। Import गर्न चाहिने प्रश्न विवरण अधुरो छ।");
  } catch (error) {
    if (startedIn === sessionVersion) showStatus(describeError(error), true);
  } finally {
    if (startedIn === sessionVersion) load.disabled = false;
  }
});

questions.addEventListener("click", () => {
  if (questionData && isAdmin(auth.currentUser)) downloadJson("jftdecjanset-set_7.json", questionData);
});
review.addEventListener("click", () => {
  if (reviewData && isAdmin(auth.currentUser)) downloadJson("set_7-review.json", reviewData);
});
