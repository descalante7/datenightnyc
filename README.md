# DateNYght 🍸

A curated dating guide for Manhattan neighborhoods with venue recommendations, playlist upgrades, and dating advice.

## 🌟 Features

- **Neighborhood Guides**: Detailed venue recommendations for different Manhattan areas
- **Interactive Maps**: Google Maps integration with venue locations and walking directions
- **Playlist Upgrades**: Curated YouTube playlists for different date vibes
- **Am I Cooked?**: Q&A system for dating advice and community input
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - this is a static website!

### Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/zachescalante/dateNYght.git
   cd dateNYght
   ```

2. **Open the website**
   - **Option A**: Double-click `index.html` to open in your browser
   - **Option B**: Use a local server (recommended for full functionality)
   
3. **Using a local server** (recommended)
   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js (if you have it installed)
   npx http-server
   
   # Using PHP (if you have it installed)
   php -S localhost:8000
   ```

4. **Access the website**
   - Open your browser and go to `http://localhost:8000`
   - The website will load with full functionality

## 📁 Project Structure

```
dateNYght/
├── index.html                 # Main homepage
├── chelsea.html              # Chelsea neighborhood guide
├── am-i-cooked.html          # Dating advice Q&A
├── upgrade-the-playlist.html # Curated playlists
├── css/
│   ├── main.css              # Global styles
│   └── chelsea.css           # Chelsea-specific styles
├── js/
│   └── maps.js               # Google Maps integration
├── neighborhoods/            # Individual neighborhood pages
│   ├── chelsea.html
│   ├── soho.html
│   ├── tribeca.html
│   └── ... (other neighborhoods)
└── manhattan-map.png         # Main map image
```

## 🗺️ Neighborhoods Covered

- **Chelsea** - Casual drinks and upscale dining
- **Soho** - Trendy boutiques and art galleries
- **Tribeca** - Upscale restaurants and bars
- **West Village** - Cozy cafes and intimate spots
- **East Village** - Dive bars and casual eats
- **Harlem** - Soul food and jazz
- **And more...**

## 🎵 Playlist Features

Each playlist includes:
- **Artist information**
- **Vibe descriptions**
- **Era context**
- **Personal recommendations**
- **Direct YouTube embeds**

## 💬 Am I Cooked? Q&A

- **Submit dating dilemmas** via Google Forms
- **Community advice** from other users
- **Expert dating tips** and guidance
- **Real-world scenarios** and solutions

## 🛠️ Customization

### Adding New Neighborhoods
1. Create a new HTML file in the `neighborhoods/` directory
2. Follow the structure of existing neighborhood pages
3. Add venue information and Instagram embeds
4. Update the main `index.html` with a link to your new page

### Adding New Playlist Tracks
1. Edit `upgrade-the-playlist.html`
2. Add a new `.track-item` div
3. Include YouTube embed and track information
4. Add your personal description

### Updating Venue Information
1. Edit the specific neighborhood HTML file
2. Update venue details, prices, and hours
3. Replace Instagram embeds with current posts
4. Update Google Maps coordinates if needed

## 🌐 Deployment

### GitHub Pages (Recommended)
1. Push your changes to GitHub
2. Go to repository Settings → Pages
3. Select "Deploy from a branch"
4. Choose `main` branch and `/ (root)` folder
5. Your site will be available at `https://yourusername.github.io/dateNYght`

### Other Hosting Options
- **Netlify**: Drag and drop the folder to deploy
- **Vercel**: Connect your GitHub repository
- **Firebase Hosting**: Use Firebase CLI to deploy
- **Any static hosting service**

## 🔧 Technical Details

- **Frontend**: HTML5, CSS3, JavaScript
- **Maps**: Google Maps JavaScript API
- **Forms**: Google Forms integration
- **Responsive**: Mobile-first design
- **No backend required**: Static site generation

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Maps not loading?
- Check your internet connection
- Ensure Google Maps API key is valid
- Check browser console for errors

### Forms not working?
- Verify Google Forms are properly set up
- Check form permissions and sharing settings
- Ensure forms are published and accessible

### Styling issues?
- Clear browser cache
- Check CSS file paths
- Verify all CSS files are included

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check the troubleshooting section above
- Review the project structure and documentation

---

**Happy dating! 🍸💕**
