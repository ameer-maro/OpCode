<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=245&color=0:050816,35:0B2447,75:1166C6,100:31C3FF&text=OPCODE&fontColor=FFFFFF&fontSize=86&fontAlignY=39&desc=BEHIND%20THE%20CODE%2C%20COMES%20OPCODE&descAlignY=62&animation=fadeIn" alt="OPCODE animated blue header" width="100%" />

<a href="https://opcode-ashen.vercel.app"><img src="https://img.shields.io/badge/🚀_ENTER_THE_UNIVERSE-LIVE_DEMO-0A76D8?style=for-the-badge&labelColor=071426" alt="Live demo"></a>
<a href="https://github.com/ameer-maro/OpCode"><img src="https://img.shields.io/badge/GitHub-Source_Code-141B2D?style=for-the-badge&logo=github" alt="GitHub source"></a>

<br><br>

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=23&duration=2600&pause=850&color=41C3FF&center=true&vCenter=true&width=860&height=55&lines=WRITE+CODE.+WATCH+IT+COME+ALIVE.;12+LANGUAGES.+ONE+INTERACTIVE+UNIVERSE.;EXPLORE+THE+COMPILER+PIPELINE.;BUILD+%E2%86%92+RUN+%E2%86%92+LEARN+%E2%86%92+REPEAT." alt="Animated rotating OPCODE messages" />

<br>

![HTML](https://img.shields.io/badge/HTML5-141C30?style=flat-square&logo=html5&logoColor=E34F26)
![CSS](https://img.shields.io/badge/CSS3-141C30?style=flat-square&logo=css&logoColor=4B9CD3)
![JavaScript](https://img.shields.io/badge/JavaScript-141C30?style=flat-square&logo=javascript&logoColor=F7DF1E)
![Node](https://img.shields.io/badge/Node.js-141C30?style=flat-square&logo=nodedotjs&logoColor=5FA04E)
![Vercel](https://img.shields.io/badge/Vercel-141C30?style=flat-square&logo=vercel&logoColor=FFFFFF)
![Version](https://img.shields.io/badge/package-v3.0.0-1674D1?style=flat-square)
![License](https://img.shields.io/badge/license-not_specified-404C63?style=flat-square)

<br>

<a href="#-the-mission">Mission</a> ·
<a href="#-features">Features</a> ·
<a href="#-interactive-system-map">Mind Map</a> ·
<a href="#-the-compiler-journey">Compiler</a> ·
<a href="#-quick-start">Quick Start</a> ·
<a href="#-the-architecture">Architecture</a> ·
<a href="#-important-limitations">Limitations</a>

</div>

---

## 🌌 THE MISSION

> **Code is a world. Step inside it.**

**OPCODE** is an animated, interactive programming playground where source code turns into experiments, visual previews, and deeper understanding. Instead of only reading about software, learners can edit examples, run JavaScript, preview HTML, investigate languages, and walk through the ideas that power a compiler.

**Built by [Ameer Marwan](https://github.com/ameer-maro)** · [Open the live experience](https://opcode-ashen.vercel.app)

<table>
<tr><td align="center"><b>12</b><br>Language starters</td><td align="center"><b>6</b><br>Conceptual compiler stages</td><td align="center"><b>3</b><br>Visual themes</td><td align="center"><b>∞</b><br>Ideas to explore</td></tr>
</table>

## ✨ FEATURES

<table>
<tr>
<td width="50%" valign="top">

### 💻 Interactive Studio
- Editable source-code workspace
- JavaScript execution in a Web Worker
- Two-second JavaScript execution timeout
- Sandboxed HTML preview
- Download source code and exported HTML
- Save and reopen drafts locally in the browser

</td>
<td width="50%" valign="top">

### 🧠 Compiler Explorer
- Step through six conceptual stages
- Try **Fibonacci**, **dead code**, and **loop optimization** examples
- Step, autoplay, or reset the walkthrough
- Learn how source becomes lower-level instructions

</td>
</tr>
<tr>
<td valign="top">

### 🌐 Language Universe
- Twelve language starters
- Search and browse language cards
- Filter by web, systems, or data and scripting
- Load starter examples into the editor

</td>
<td valign="top">

### 🔎 Upcode Research
- Search programming topics from the interface
- Follow source-linked research results
- Learn from Stack Overflow discussions and Wikipedia results via the research API
- Optional server-side Neon research caching when configured

</td>
</tr>
<tr>
<td valign="top">

### 🎨 Cinematic Experience
- Animated code wallpaper and symbol orbits
- Scroll-triggered reveals and progress indicators
- Dark, daylight, and amber-terminal themes
- Motion settings and reduced-motion support

</td>
<td valign="top">

### 🧩 Practice & Accounts
- Five-question programming challenge with explanations
- Optional Guest / Sign in interface
- Browser-local drafts, even when signed in
- Handy keyboard shortcut: **Ctrl / ⌘ + Enter**

</td>
</tr>
</table>

## 🪐 INTERACTIVE SYSTEM MAP

```mermaid
flowchart TD
    A["🌌 OPCODE"] --> B["💻 Studio"]
    A --> C["🧠 Compiler Explorer"]
    A --> D["🌐 Language Universe"]
    A --> E["🔎 Upcode Research"]
    A --> F["🎨 Experience & Settings"]
    B --> G["JavaScript Worker"]
    B --> H["Sandboxed HTML"]
    B --> I["Local Drafts + Exports"]
    C --> J["6 Educational Stages"]
    D --> K["12 Starter Languages"]
    E --> L["Stack Overflow + Wikipedia"]
    E --> M["Optional Neon Cache"]
    F --> N["Themes + Motion Controls"]
    classDef core fill:#0b2447,color:#fff,stroke:#48c7ff,stroke-width:3px;
    classDef branch fill:#153a66,color:#fff,stroke:#69caff;
    class A core;
    class B,C,D,E,F branch;
```

<details>
<summary><b>🧭 Click to explore the user journey</b></summary>

```mermaid
flowchart LR
    A["Open OPCODE"] --> B{"What do you want to do?"}
    B -->|Build| C["Choose starter"]
    C --> D["Edit code"]
    D --> E{"HTML or JS?"}
    E -->|JavaScript| F["Execute in Worker"]
    E -->|HTML| G["Sandboxed preview"]
    F --> H["Download or save"]
    G --> H
    B -->|Learn| I["Walk through compiler stages"]
    B -->|Research| J["Ask Upcode"]
    J --> K["Inspect linked sources"]
```

</details>

## ⚙️ THE COMPILER JOURNEY

<div align="center">

**SOURCE CODE → TOKENS → SYNTAX TREE → TYPES → INTERMEDIATE REPRESENTATION → MACHINE CODE**

</div>

```mermaid
flowchart LR
    A["01 · Source"] --> B["02 · Tokens"]
    B --> C["03 · Syntax Tree"]
    C --> D["04 · Types"]
    D --> E["05 · IR"]
    E --> F["06 · Machine Code"]
    classDef stage fill:#0A274A,color:#fff,stroke:#42BCFF;
    class A,B,C,D,E,F stage;
```

This is an **educational illustration** of compilation, not a native binary compiler. The stages are designed to make difficult concepts approachable and visual.

## 🧑‍💻 LANGUAGE UNIVERSE

Explore a dozen starter languages from the live interface. The editor can load examples for exploration and export; **the in-browser execution engine specifically supports JavaScript**, alongside HTML preview. Other language starters are **not** claimed to execute as native code.

<div align="center">
<img src="https://skillicons.dev/icons?i=js,ts,html,css,python,rust,cpp,go,swift,lua&perline=10" alt="A selection of programming language icons" />
</div>

The repository also contains SVG logo assets in [`/logos`](https://github.com/ameer-maro/OpCode/tree/main/logos).

## 🚀 QUICK START

**Requirements:** Node.js 18+ and Git.

```bash
git clone https://github.com/ameer-maro/OpCode.git
cd OpCode
npm install
npm start
```

Visit **http://localhost:3000** in your browser.

To change the port:

```bash
PORT=3001 npm start
```

To validate JavaScript syntax:

```bash
npm run check
```

If you modify the authentication source:

```bash
npm run build:auth
npm run check
```

**No installation needed just to explore:** [Launch OPCODE online](https://opcode-ashen.vercel.app).

## 🏗️ THE ARCHITECTURE

```mermaid
flowchart TD
    A["Browser · index.html"] --> B["UI modules · CSS and JS"]
    B --> C["Studio / Compiler / Language cards"]
    C --> D["Web Worker · JavaScript runtime"]
    C --> E["Sandboxed HTML iframe"]
    B --> F["Browser-local draft storage"]
    B --> G["Upcode research"]
    G --> H["Vercel /api/research"]
    H --> I["Stack Exchange API"]
    H --> J["Wikipedia API"]
    H -. "if DATABASE_URL is configured" .-> K["Neon Postgres cache"]
    classDef blue fill:#102B50,color:#fff,stroke:#54C1FF;
    class A,B,C,D,E,F,G,H,I,J,K blue;
```

### Repository highlights

| File / folder | Purpose |
|:--|:--|
| `index.html` | Main page, semantic sections and interface |
| `style.css` | Core visual styling |
| `app.js` | Studio and central app interactions |
| `experience.js`, `cinematic.js` | Experience and cinematic interactions |
| `intro-readme.js`, `brand-finish.js` | Additional experience and visual polish |
| `simplify.js` | Interface enhancements |
| `auth.js`, `auth.bundle.js` | Authentication source and browser bundle |
| `api/research.js` | Server-side programming research endpoint |
| `logos/` | Local language/tool SVG icons |
| `serve.cjs` | Local development server |
| `package.json` | Scripts and dependencies |

The project uses HTML, CSS, and JavaScript, with Node.js tooling and a Vercel-compatible research endpoint.

## 🔬 THREE WAYS TO EXPLORE

**01 · Build something.** Open **Studio**, select JavaScript or HTML, change the example, and choose **Run / Preview**. Download your code or store your draft in the browser.

**02 · Inspect the machine.** Enter **Compiler**, choose a preset, and move through the six conceptual stages to discover how programming languages are processed.

**03 · Follow a question.** Open **Upcode Research**, ask about a language, algorithm, or compiler idea, and inspect the linked resources.

## 🌠 EXPERIENCE DESIGN

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=17&duration=2200&pause=900&color=69D3FF&center=true&vCenter=true&width=780&lines=DEEP+SPACE+%2F+DAYLIGHT+%2F+AMBER+TERMINAL;MOTION+YOU+CAN+CONTROL;INTERACTION+BUILT+FOR+CURIOSITY" alt="Animated design philosophy" />

</div>

The interface includes a cinematic introduction, flowing code visuals, a responsive editor, thematic language cards, and user-controlled animation intensity. Prefer fewer moving elements? Lower the animation intensity or use the system's reduced-motion settings.

## 🌐 DEPLOYMENT

The front-end is composed of static assets and can be hosted as a static site. To preserve **`/api/research`**, deploy with support for the Vercel serverless API route and install the project dependencies.

**Environment variable (optional):**

```env
DATABASE_URL=your_neon_postgres_connection_string
```

The research API can work without the database cache, provided external research services are reachable. Do **not** commit secrets or a real `.env` file.

<div align="center">

[![Live Site](https://img.shields.io/badge/OPEN_LIVE_OPCODE-0D78D4?style=for-the-badge&logo=vercel&logoColor=white)](https://opcode-ashen.vercel.app)
[![Source](https://img.shields.io/badge/EXPLORE_REPOSITORY-101827?style=for-the-badge&logo=github)](https://github.com/ameer-maro/OpCode)

</div>

## ⚠️ IMPORTANT LIMITATIONS

| Capability | What to expect |
|:--|:--|
| JavaScript runner | Executes in a worker with a two-second timeout; not a general secure execution service |
| HTML preview | Displays HTML in a sandboxed iframe |
| Other language examples | Editable and exportable, **not natively executed** |
| Compiler visualization | Conceptual walkthrough, **not a production compiler** |
| Saved projects | Stored **locally in the current browser**, not synchronized across devices |
| Account sign-in | Does **not** automatically back up or synchronize drafts |
| Upcode research | Depends on external APIs and network availability |
| Neon | Optional research cache only when configured and provisioned |

## 🛣️ POSSIBLE NEXT STEPS

- [ ] Add automated interaction tests for the studio and compiler walkthrough
- [ ] Expand accessible keyboard navigation and screen-reader feedback
- [ ] Offer explicit export/import of complete local project collections
- [ ] Add language-specific external execution providers with clear security boundaries
- [ ] Document screenshots and short demo recordings
- [ ] Add formal release notes and a selected open-source license

*These are ideas for future development, not promises of existing features.*

## 🤝 CONTRIBUTE & GIVE FEEDBACK

Found a bug? Have a useful idea? Open an [issue](https://github.com/ameer-maro/OpCode/issues) or propose a [pull request](https://github.com/ameer-maro/OpCode/pulls).

The repository currently does not declare a license. Please seek permission before redistributing or reusing substantial parts of the code.

## 💙 CREATOR

<div align="center">

<img src="https://github-readme-stats.vercel.app/api?username=ameer-maro&show_icons=true&hide_border=true&bg_color=050816&title_color=51C7FF&text_color=E8F5FF&icon_color=51C7FF" alt="Ameer GitHub stats" />

**Designed & developed by [Ameer Marwan](https://github.com/ameer-maro)**

*Behind the code, comes OPCODE.*

[![Star](https://img.shields.io/badge/⭐_STAR_THIS_PROJECT-0D6BC5?style=for-the-badge)](https://github.com/ameer-maro/OpCode/stargazers)
[![Issues](https://img.shields.io/badge/💡_SHARE_AN_IDEA-151E34?style=for-the-badge)](https://github.com/ameer-maro/OpCode/issues)

<img src="https://capsule-render.vercel.app/api?type=waving&height=135&section=footer&color=0:050816,55:0B2447,100:1677C8" alt="Blue gradient wave footer" width="100%" />

</div>
