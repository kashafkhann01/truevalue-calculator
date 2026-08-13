# TrueValue — Precision Reversible Calculator

A simple, mobile-responsive calculator that solves a subtle problem: normal calculators round off numbers as you type, so a reversed calculation like `100 ÷ 3 × 3` often doesn't return exactly `100`.

**TrueValue** keeps full floating-point precision internally at every step, while only the display rounds for readability. So dividing and then multiplying back by the same number always returns the original value — verified live with an "Exact match" badge.

## 🔗 Demo

Open `index.html` in any browser — no build step, no dependencies.

## ✨ Features

- Standard calculator operations: add, subtract, multiply, divide, percent, backspace, sign toggle
- Full-precision math kept internally, independent of what's rounded on screen
- Live "Exact match" badge when a divide-then-multiply-by-the-same-number sequence returns to the original value
- Keyboard support (number keys, `+ - * /`, `Enter`, `Backspace`, `Escape`)
- Fully responsive — works on mobile, tablet, and desktop
- Zero dependencies — plain HTML, CSS, and JavaScript

## 🛠️ How it works

Most calculators show and store the same rounded number, so precision is lost with every step. TrueValue separates the two:

- **Display value** — what you see, rounded to a readable number of decimals
- **Stored value** — the full, unrounded result, used for every calculation that follows

Because the next operation always uses the stored value (not the rounded display), a round trip like divide → multiply by the same number lands back on the exact original number.

## 📁 Project structure
```
├── index.html    # Markup/structure
├── style.css     # Styling and layout
└── script.js     # Calculator logic
```

## 🚀 Getting started

```bash
git clone https://github.com/your-username/truevalue-calculator.git
cd truevalue-calculator
```

Then just open `index.html` in your browser.

## 📄 License

Free to use and modify.
