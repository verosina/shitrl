# Verdura Presentation - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd verdura-presentation
npm install
```

### Step 2: Start the Presentation
```bash
npm start
```
The presentation will open at http://localhost:3000

### Step 3: Present!
- Click **Play** to auto-advance through slides
- Use **Next/Previous** for manual control
- Interact with the 3D scenes (drag to rotate, scroll to zoom)

---

## 🎮 Controls

| Control | Action |
|---------|--------|
| **Play Button** | Start auto-advancing through slides |
| **Pause Button** | Stop auto-advance |
| **Next Button** | Go to next slide |
| **Previous Button** | Go to previous slide |
| **Mouse Drag** | Rotate 3D scene |
| **Mouse Scroll** | Zoom in/out |
| **Right-Click Drag** | Pan camera |

---

## 📊 Presentation Structure

**Total Duration:** ~8 minutes  
**Total Slides:** 11

1. **Intro** (30s) - Verdura overview
2. **Problem** (45s) - Urban crisis
3. **Background** (50s) - Research
4. **Hypothesis** (40s) - Solution approach
5. **Methods** (35s) - Research methods
6. **Results** (45s) - Findings
7. **Solution** (60s) - Five technologies ⭐ KEY SLIDE
8. **Sustainability** (50s) - Community impact
9. **Reflections** (40s) - Team learnings
10. **Next Steps** (45s) - Roadmap
11. **Closing** (30s) - Call to action

---

## 🎨 Customization Tips

### Change Slide Content
Open `src/App.js` and find the `slides` array (around line 100):
```javascript
const slides = [
  {
    title: "Your New Title",
    subtitle: "Your New Subtitle",
    content: "Your new content here...",
    duration: "30s"  // Change timing
  },
  // ... more slides
];
```

### Adjust Colors
Edit `tailwind.config.js`:
```javascript
verdura: {
  green: '#10b981',  // Change to your color
  blue: '#3b82f6',
  gold: '#f59e0b',
  purple: '#8b5cf6',
}
```

### Modify 3D Scenes
In `src/App.js`, find the `Scene3D` component and update `sceneComponents`:
```javascript
const sceneComponents = {
  0: <City scale={1.5} />,     // Slide 1
  1: <Globe scale={1.2} />,    // Slide 2
  // ... customize each slide's 3D scene
};
```

---

## 🏗️ Building for Production

### Create Production Build
```bash
npm run build
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Drag the `build` folder to https://app.netlify.com/drop
2. Done!

### Deploy to GitHub Pages
```bash
npm install --save-dev gh-pages

# Add to package.json:
"homepage": "https://yourusername.github.io/verdura-presentation",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy:
npm run deploy
```

---

## 🐛 Troubleshooting

### Issue: 3D scenes not rendering
**Solution:** Ensure your browser supports WebGL. Try Chrome or Firefox.

### Issue: Slides not advancing
**Solution:** Check that you clicked the Play button (it should show "Pause" when active).

### Issue: Build errors
**Solution:** Delete `node_modules` and `package-lock.json`, then run `npm install` again.

### Issue: Port 3000 already in use
**Solution:** Use a different port:
```bash
PORT=3001 npm start
```

---

## 📱 Presentation Tips

### For Best Results:
1. **Use fullscreen mode** (F11 in most browsers)
2. **Close other tabs** for better performance
3. **Test before presenting** to ensure smooth operation
4. **Have a backup** (PDF export or screenshots)
5. **Practice transitions** between slides

### Presenter Notes:
- Slide 1: Introduce the team and project vision
- Slide 2: Emphasize the urgency of the problem
- Slide 3: Highlight scientific credibility
- Slide 7: **KEY SLIDE** - Spend extra time here explaining each technology
- Slide 11: End with strong call to action

---

## 🎯 Key Features to Highlight

When presenting, emphasize:
- ✨ **Interactive 3D visualizations** - Unique to this presentation
- 🌱 **Five integrated technologies** - Comprehensive solution
- 🤝 **Community-focused approach** - Inclusive design
- 📊 **Research-backed** - Scientific validation
- 🚀 **Scalable solution** - Works for any city size

---

## 📞 Need Help?

- **Documentation:** See README.md for detailed information
- **Project Page:** https://joinlaunchpad.com/#/projects/6223/green-citadel-of-tomorrow
- **React Docs:** https://react.dev
- **Three.js Docs:** https://threejs.org/docs

---

## ✅ Pre-Presentation Checklist

- [ ] Tested presentation on target computer
- [ ] Verified internet connection (for fonts)
- [ ] Practiced navigation controls
- [ ] Reviewed all slide content
- [ ] Prepared talking points for each slide
- [ ] Set up backup plan
- [ ] Tested audio/video setup (if applicable)
- [ ] Arrived early to set up

---

## 🌟 Success Tips

1. **Start with Impact** - Open strong with the city flyover
2. **Tell a Story** - Follow the problem → solution → future arc
3. **Engage the Audience** - Mention the interactive 3D elements
4. **Pause on Key Slides** - Especially Slide 7 (the solution)
5. **End with Vision** - Leave them inspired about Verdura's potential

---

**Good luck with your presentation! 🎉**

*Built with 💚 by the Verdura Team*
