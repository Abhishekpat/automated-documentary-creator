# 🎬 Automated Documentary Creator

> Transform any article into a narrated documentary-style video presentation — entirely in the browser, no backend needed.

[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR_BADGE_ID/deploy-status)](https://automated-documentary-creator.netlify.app)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green.svg)

---

## 🌐 Live Demo

**[➡️ View Live on Netlify](https://automated-documentary-creator.netlify.app)**

---

## 📖 About

The **Automated Documentary Creator** is a fully client-side web application that takes any long-form article and converts it into a cinematic, narrated documentary presentation. It leverages the **Web Speech API** for voice narration and the **MediaRecorder API** to record and export the final video — all without a single backend call.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📝 Article Input | Paste any article text (min. 300 characters) |
| 🧩 Scene Generation | Automatically splits article into 4–6 documentary scenes |
| 🎙️ Voice Narration | Real-time text-to-speech using Web Speech API |
| 🎨 Animated Visuals | Cinematic gradient backgrounds with smooth transitions |
| 🎥 Video Recording | Records full presentation with narration via MediaRecorder API |
| 💾 Downloadable Output | Exports as `.webm` video file |
| ⚡ No Backend | Runs 100% in the browser |
| 🎚️ Adjustable Voice Speed | Control narration speed from 0.5× to 2.0× |

---

## 🚀 How to Use

1. **Open** the [live demo](https://automated-documentary-creator.netlify.app) (or open `index.html` locally)
2. **Paste** any article text into the textarea (minimum 300 characters)
3. **Adjust** voice speed using the slider (optional)
4. **Click** `Generate Documentary` to create scenes
5. **Click** `Play Preview` to see and hear the documentary
6. **Click** `Record & Download` to save the `.webm` video
7. **Click** `Reset` to start over with a new article

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic markup |
| CSS3 | Cinematic styling, gradients, and animations |
| Vanilla JavaScript | All application logic and processing |
| Web Speech API | Text-to-speech narration |
| MediaRecorder API | Video capture and encoding |
| Canvas API | Visual rendering of each scene |

---

## 📁 Project Structure

```
automated-documentary-creator/
├── index.html       # Main HTML structure
├── style.css        # Cinematic styling and animations
├── script.js        # Core application logic
├── netlify.toml     # Netlify deployment config
└── README.md        # Project documentation
```

---

## ⚙️ How It Works

### Scene Generation
1. **Text Parsing** — Article split into sentences using regex
2. **Scene Grouping** — Sentences grouped into 2–4 sentence clusters
3. **Title Extraction** — Scene titles from first 5 words of each scene
4. **Content Summarization** — Top sentences scored by keyword importance
5. **Scene Optimization** — Ensures 4–6 scenes regardless of article length

### Video Recording
1. A 1280×720 canvas is created
2. Gradient backgrounds and text are rendered per scene
3. Web Speech API generates real-time narration audio
4. Canvas stream captured at 30fps + audio merged
5. MediaRecorder saves as `.webm` → auto-downloads on completion

---

## 🌍 Browser Compatibility

| Browser | Support |
|---|---|
| Chrome / Edge | ✅ Full (recommended) |
| Firefox | ✅ Full |
| Safari | ⚠️ Partial (limited voice) |

---

## 💻 Run Locally

No build step or server required:

```bash
# Just open index.html in your browser
# Or use a simple local server:
npx serve .
```

---

## 📦 Deploy Your Own

### Netlify (One-Click)
1. Fork this repository
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Select your fork — Netlify auto-detects `netlify.toml`
4. Click **Deploy** — done!

### GitHub Pages
```bash
git clone https://github.com/Abhishekpat/automated-documentary-creator.git
cd automated-documentary-creator
# Enable GitHub Pages from Settings → Pages → Deploy from main branch
```

---

## 📋 Limitations

- Video format is `.webm` (not universally supported)
- Voice quality depends on the browser's speech synthesis engine
- Older browsers may not support all features
- Large articles (10,000+ characters) may generate longer videos

---

## 🔮 Future Enhancements

- [ ] Multiple voice selection
- [ ] Custom background images / themes
- [ ] MP4 export format
- [ ] Scene editing capabilities
- [ ] Background music options

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Credits

Built with modern browser APIs — no external dependencies or frameworks required.

| API | Use |
|---|---|
| [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) | Voice narration |
| [MediaRecorder API](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder) | Video recording |
| [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) | Visual rendering |
