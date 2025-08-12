import { searchEmojis, EMOJI_KEYWORDS } from "./node_modules/emoogle-emoji-search-engine/dist/index.js";

const container = document.getElementById("container");
const searchInput = document.getElementById("search");
const toast = document.getElementById("toast");

// Create a flattened emoji list for default view
const emojis = Object.keys(EMOJI_KEYWORDS).map((char) => ({
  emoji: char,
  description: EMOJI_KEYWORDS[char][0] || "",
}));

function renderEmojiGrid(list) {
  container.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "emoji-grid";

  list.forEach((e) => {
    const btn = document.createElement("div");
    btn.className = "emoji";
    btn.textContent = e.emoji;
    btn.title = e.description;
    btn.addEventListener("click", () => copyEmoji(e.emoji));
    grid.appendChild(btn);
  });

  container.appendChild(grid);
}

function copyEmoji(char) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(char).then(showToast).catch(showToast);
    } else {
        const textarea = document.createElement("textarea");
        textarea.value = char;
        document.body.appendChild(textarea);
        textarea.select();
        try { document.execCommand("copy"); } catch (_) {}
        document.body.removeChild(textarea);
        showToast();
    }
}

function showToast() {
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1500);
}

// Initial render – show all emojis
renderEmojiGrid(emojis);

// Live search
searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
        renderEmojiGrid(emojis);
        return;
    }
    const filteredChars = searchEmojis(query, 400); // plenty of results
    const filtered = filteredChars.map((char) => ({
      emoji: char,
      description: EMOJI_KEYWORDS[char]?.[0] || "",
    }));
    renderEmojiGrid(filtered);
});