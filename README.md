# ⚡ QuizMaster - Modern Interactive Quiz Application

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

A feature-rich, high-performance, and responsive Web Quiz Application built with **Vanilla JavaScript (ES6+)**, **HTML5**, and **CSS3**. Includes customizable countdown timers, lifelines, synthesized Web Audio sound effects, end-of-quiz analytics, leaderboard persistence, and a custom quiz creator.

---

## ✨ Features

- 🎯 **Multi-Category & Difficulty Selection**: Pick from Web Dev, Science, History, Pop Culture, or All Topics across Easy, Medium, and Hard difficulty levels.
- ⏱️ **Per-Question Countdown Timer**: Visual SVG circular timer countdown (10s, 15s, 30s, or Off) with dynamic urgency styling.
- 🔮 **Interactive Lifelines**:
  - 🌓 **50:50**: Striking out two wrong answers.
  - ⏳ **+10s Time**: Adds extra seconds when running short on time.
  - ⏭️ **Skip Question**: Advance to the next question without penalty.
- 🔊 **Procedural Web Audio Engine**: Zero external audio dependencies! Built-in sound synthesizer generates UI clicks, countdown ticks, correct chimes, error buzzers, and victory fanfare.
- 📊 **End-of-Quiz Result Analytics**:
  - Score calculations with speed & streak bonuses.
  - Total accuracy percentage & average response time.
  - Performance rank badges (*Grandmaster*, *Quiz Master*, *Scholar*, *Apprentice*).
  - Itemized question review showing user answers vs correct options with explanation cards.
- 🏆 **Leaderboard**: Hall of Fame stored locally using `localStorage`.
- ✏️ **Custom Quiz Creator**: Add custom questions directly in the application.
- 🌙 **Dark / Light Theme**: Persistent theme switcher with system preference support.
- ⌨️ **Full Keyboard Shortcuts**: `1-4` or `A-D` to choose options, `Enter` to advance.

---

## 📂 File Structure

```text
Quiz App/
├── index.html        # Single-page layout, containers, and modal dialogs
├── styles.css        # Master design system, dark/light theme tokens & keyframes
├── questions.js      # Multi-category question dataset
├── audio.js          # Web Audio API procedural sound synthesizer
├── app.js            # Core quiz state, timer countdown, lifelines & leaderboard
├── .gitignore        # Standard Git exclusion file
├── LICENSE           # MIT Open-Source License
└── README.md         # Documentation & setup guide
```

---

## 🚀 Getting Started

### 1. Direct Browser Run
No build steps or dependencies needed! Simply clone the repo and open `index.html`:
```bash
git clone https://github.com/YOUR-USERNAME/quiz-app.git
cd quiz-app
```
Then double-click `index.html` or open it in any web browser.

### 2. Local HTTP Server
You can also launch a lightweight local server:

**Using Python:**
```bash
python -m http.server 8080
```
Open `http://localhost:8080` in your browser.

**Using Node / `npx`:**
```bash
npx serve .
```

---

## 🌍 How to Deploy on GitHub Pages (Free Hosting)

Publish your live quiz app on GitHub in 3 simple steps:

1. Create a new public repository on GitHub named `quiz-app`.
2. Push your code to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/quiz-app.git
   git branch -M main
   git push -u origin main
   ```
3. Go to your repository on GitHub:
   - Click **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, select **Deploy from a branch**.
   - Under **Branch**, select `main` and `/ (root)`, then click **Save**.
   - Your live website URL will be ready at: `https://YOUR-USERNAME.github.io/quiz-app/`

---

## ⌨️ Keyboard Navigation

| Key | Action |
| --- | --- |
| `1` or `A` | Choose Option A |
| `2` or `B` | Choose Option B |
| `3` or `C` | Choose Option C |
| `4` or `D` | Choose Option D |
| `Enter` / `Space` | Advance to Next Question / Results |

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.
