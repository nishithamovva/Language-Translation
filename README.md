# 🌐 AITranslate

A modern, responsive, and offline-capable language translation web app built with **vanilla HTML, CSS, and JavaScript**. Features a sleek matte-black UI, localStorage persistence, and PWA support.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=flat&logo=pwa&logoColor=white)

---

## ✨ Features

- **Real-time Translation** — Translate text between 13+ languages including English, Hindi, Spanish, French, German, Japanese, Telugu, Tamil, and more.
- **Translation History** — All translations are saved locally and accessible from the sidebar.
- **Offline Support** — Service Worker caches app assets for offline use.
- **PWA Installable** — Add to home screen on mobile devices.
- **Matte Black Theme** — Premium dark UI with accessible contrast ratios.
- **Responsive Design** — Mobile-first layout that scales beautifully to desktop.
- **Accessible** — Keyboard navigable, semantic HTML, ARIA labels, and `prefers-reduced-motion` support.
- **No Backend Required** — Runs entirely in the browser.

---

## 🚀 Getting Started

### Option 1: Open directly
Simply open `index.html` in any modern web browser. **No build step, no Node.js, no backend required.**

### Option 2: Local server (for full PWA support)
```bash
# Using Python
python -m http.server 8000

# Using Node.js (if available)
npx serve .
```
Then open `http://localhost:8000` in your browser.

---

## 📁 Project Structure

```
Language-Translation/
├── index.html        # Main HTML entry point
├── styles.css        # All styles (CSS custom properties, responsive, dark theme)
├── app.js            # Main application logic (ES module)
├── storage.js        # localStorage abstraction with versioned schema & migrations
├── utils.js          # Helper utilities (ID generation, sanitization, date formatting)
├── sw.js             # Service Worker for offline caching
├── manifest.json     # PWA manifest
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

---

## 🌍 Supported Languages

| Code | Language   | Code | Language   |
|------|------------|------|------------|
| `auto` | Auto Detect | `hi` | Hindi |
| `en` | English    | `te` | Telugu     |
| `es` | Spanish    | `ta` | Tamil      |
| `fr` | French     | `ml` | Malayalam  |
| `de` | German     | `kn` | Kannada    |
| `ja` | Japanese   | `mr` | Marathi    |
| `gu` | Gujarati   | `bn` | Bengali    |

---

## 💾 Data Schema & Storage

Data is persisted in `localStorage` under the key `translationApp:data`.

```json
{
  "version": 1,
  "history": [
    {
      "id": "uuid-string",
      "sourceLang": "en",
      "targetLang": "hi",
      "sourceText": "Hello world",
      "translatedText": "नमस्ते दुनिया",
      "createdAt": "2026-05-25T16:52:00.000Z"
    }
  ]
}
```

The `storage.js` module handles safe migrations for future schema updates. If localStorage data is corrupted, the app gracefully falls back to defaults.

---

## 🧪 Manual Test Checklist

1. **Load App** — Open `index.html`, verify the UI renders with the matte-black theme.
2. **Translate** — Enter text, select source/target languages, click "Translate". Verify output appears.
3. **Auto Detect** — Set source to "Detect Language", translate, and verify it works.
4. **History** — Verify the translation appears in the history sidebar.
5. **Persistence** — Reload the page and confirm history is retained.
6. **Delete History** — Hover a history item, click ✕, verify removal.
7. **Responsive** — Resize the browser; panels should stack on mobile.
8. **Accessibility** — Tab through the UI; verify focus states are visible and logical.
9. **Offline** — Disconnect internet, reload; cached assets should load (requires a server for SW).

---

## 🛠 Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Structure   | HTML5 (semantic)                  |
| Styling     | Vanilla CSS (custom properties)   |
| Logic       | Vanilla JavaScript (ES2020+ modules) |
| Translation | Google Translate API (free endpoint) |
| Storage     | localStorage (versioned schema)   |
| Offline     | Service Worker + Cache API        |
| PWA         | Web App Manifest                  |

---

## 🔮 Future Improvements

- [ ] Integrate with official Google Cloud Translation or Gemini API
- [ ] Voice input/output using Web Speech API
- [ ] Copy to clipboard button
- [ ] Text-to-speech for translated text
- [ ] Export/import translation history
- [ ] Multiple theme options
- [ ] Phrase/favorites bookmarking

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ using vanilla web technologies
</p>
