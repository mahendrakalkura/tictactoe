# 🎮 Tic Tac Toe Game

A beautiful, client-side JavaScript tic-tac-toe game with score tracking and responsive design.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Nested-blue.svg)](https://www.w3.org/Style/CSS/)
[![HTML5](https://img.shields.io/badge/HTML5-Valid-orange.svg)](https://html.spec.whatwg.org/)

## ✨ Features

- 🎯 **Interactive 3x3 game board** - Click any cell to place X or O
- 👥 **Two-player gameplay** - Alternates between Player X and Player O
- 🏆 **Automatic win/draw detection** - Smart detection of winning combinations
- 📊 **Score tracking** - Keeps track of wins for both players and draws across multiple games
- 🔄 **Reset functionality** - Start a new round while preserving scores
- 📱 **Responsive design** - Optimized for both desktop and mobile devices
- ✨ **Smooth animations** - Beautiful hover effects and winning animations
- ♿ **Accessibility** - Keyboard navigation and focus indicators

## 🚀 Quick Start

### Local Development

Simply open `index.html` in any modern web browser. No build process or dependencies required!

```bash
# Clone the repository
git clone https://github.com/mahendrakalkura/tictactoe.git

# Navigate to the directory
cd tictactoe

# Open in browser
open index.html
```

## 🌐 Deploy to Vercel

1. Sign up at [vercel.com](https://vercel.com) (free account)
2. Click **"Add New Project"**
3. Import this GitHub repository
4. Deploy - you'll get a free subdomain like `tictactoe.vercel.app`

Vercel will automatically detect changes and redeploy when you push to your repository.

## 🎯 How to Play

1. 🖱️ **Click any empty cell** to place your mark (X or O)
2. 🔄 **Players alternate turns** automatically
3. 🏆 **Win by getting 3 in a row** horizontally, vertically, or diagonally
4. 🔁 **Click "Reset Game"** to start a new round
5. 📈 **Scores persist** across rounds until you refresh the page

## 🛠️ Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern nested CSS with explicit properties
- **JavaScript (ES6+)** - Vanilla JavaScript with no frameworks
- **Biome** - Linting and formatting for JavaScript and CSS
- **Prettier** - HTML formatting

## 📂 File Structure

```
.
├── index.html      # Main HTML structure
├── index.css       # Nested CSS with explicit properties
├── index.js        # Game logic and state management
├── vercel.json     # Vercel deployment configuration
├── biome.json      # Biome linter configuration
├── package.json    # NPM package configuration
└── README.md       # This file
```

## 🎨 Code Quality

This project uses:

- **Biome** for JavaScript and CSS linting and formatting
- **Prettier** for HTML formatting
- **Nested CSS** for better organization and maintainability
- **Explicit CSS properties** for clarity and predictability
- **Mobile-friendly design** with responsive breakpoints

### Running Linters

```bash
# Install dependencies
npm install

# Format JavaScript
npx @biomejs/biome format --write index.js

# Lint and fix JavaScript
npx @biomejs/biome check --write --unsafe index.js

# Format CSS
npx @biomejs/biome format --write index.css

# Format HTML
npx prettier --write index.html
```

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/amazing-feature`)
3. 💾 Commit your changes (`git commit -m 'Add amazing feature'`)
4. 📤 Push to the branch (`git push origin feature/amazing-feature`)
5. 🔀 Open a Pull Request

## 📄 License

This project is licensed under the GNU General Public License v3.0 - see the [LICENSE](LICENSE) file for details.

**GPL-3.0** means:
- ✅ You can use, modify, and distribute this code
- ✅ You must share your modifications under the same license
- ✅ You must include the original license and copyright notice
- ✅ You must disclose your source code when distributing

## 👤 Author

**Mahendra Kalkura**

## 🙏 Acknowledgments

- Designed with modern web standards
- Built with accessibility in mind
- Optimized for performance and user experience

---

Made with ❤️ using vanilla JavaScript, CSS, and HTML
