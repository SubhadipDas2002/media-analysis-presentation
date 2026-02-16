# Media Business Models & Acquisitions Analysis - Interactive Presentation

A modern, interactive web-based presentation about media business models and acquisitions analysis in the streaming era.

## 🎯 Features

- **Interactive Navigation**: Navigate with keyboard, mouse, or touch gestures
- **Responsive Design**: Adapts to different screen sizes
- **Progress Tracking**: Visual progress bar and slide counter
- **Fullscreen Mode**: Immersive presentation experience
- **Modern UI**: Professional design with smooth animations

## 🚀 Quick Start

### View Locally

1. Clone this repository
2. Open `index.html` in a modern web browser
3. That's it! No build process needed.

## 📤 Deploy to GitHub Pages

### Method 1: Using GitHub Web Interface

1. **Create a New Repository**
   - Go to GitHub and create a new repository
   - Name it something like `media-analysis-presentation`
   - Make it public

2. **Upload Files**
   - Click "uploading an existing file"
   - Drag and drop all files from this folder:
     - `index.html`
     - `styles.css`
     - `navigation.js`
     - `slides-data.js`
     - `README.md`
   - Commit the changes

3. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Under "Source", select "Deploy from a branch"
   - Select branch: `main` (or `master`)
   - Select folder: `/ (root)`
   - Click Save

4. **Access Your Presentation**
   - Your presentation will be live at:
     `https://yourusername.github.io/media-analysis-presentation/`
   - It may take 1-2 minutes to deploy

### Method 2: Using Git Command Line

```bash
# Initialize git in your project folder
cd presentation
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Interactive presentation"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/media-analysis-presentation.git

# Push to GitHub
git branch -M main
git push -u origin main

# Enable GitHub Pages in Settings → Pages
```

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` or `Space` | Next slide |
| `←` | Previous slide |
| `Home` | First slide |
| `End` | Last slide |
| `F` | Toggle fullscreen |

## 📱 Touch Gestures

- **Swipe Left**: Next slide
- **Swipe Right**: Previous slide

## 🎨 Customization

### Change Colors

Edit `styles.css` to modify the color scheme:

```css
/* Primary color (teal) */
background: linear-gradient(135deg, #008080, #006666);

/* Navy blue */
color: #0a1f44;
```

### Modify Slide Content

Edit `slides-data.js` to update slide content. Each slide is a template literal in the array.

### Add More Slides

Add new slide HTML to the `slidesData` array in `slides-data.js`:

```javascript
const slidesData = [
  `<div>... existing slides ...</div>`,
  `<div>... your new slide ...</div>`,
];
```

## 🛠️ Technical Stack

- **HTML5** - Structure
- **CSS3** - Styling with modern features
- **Vanilla JavaScript** - No frameworks needed!
- **Tailwind CSS** (CDN) - Utility classes
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Montserrat, Playfair Display)

## 📋 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## 📁 Project Structure

```
presentation/
├── index.html          # Main HTML file
├── styles.css          # Custom styles and navigation UI
├── navigation.js       # Slide navigation logic
├── slides-data.js      # All slide content
└── README.md          # This file
```

## 🎓 About

This presentation analyzes media business models and acquisitions in the streaming era, covering:

- Netflix's strategic evolution
- Amazon Prime's business model
- Sun TV Network regional fortress strategy
- Market consolidation trends
- Warner Bros. Discovery analysis
- Competitive dynamics and strategic insights

**Presented by:** Subhadip Das  
**Institution:** Madras School of Economics  
**Date:** February 16, 2026

## 📝 License

This project is available for educational and presentation purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your own presentations!

## 💡 Tips

- Press `F` for fullscreen mode during presentations
- Use arrow keys for smooth navigation
- Test on different devices before your presentation
- Consider adding speaker notes by modifying the slide structure

---

**Enjoy your presentation! 🎉**

For questions or issues, please open an issue on GitHub.
