# ✈️ TravelGo — Travel Booking Website

A modern, fully responsive travel agency website built with **plain HTML, CSS, and vanilla JavaScript** — no frameworks, no libraries, no build tools. Just open `index.html` in a browser and it works.

I made this as a practice project to strengthen my frontend fundamentals, so the code is intentionally simple, well-commented, and easy to follow. If you're a fresher or just getting started with web development, this can be a really handy reference for how a complete landing page comes together.

![TravelGo Homepage](images/hero.jpg)

---

## What's Inside

Here's everything this little website does:

- 🧭 **Responsive navbar** with a working mobile hamburger menu
- 🌅 **Hero section** with a full-screen travel background
- 🏝️ **Popular Destinations** — 6 cards you can filter with a live search box
- 💳 **Travel Packages** — 3 pricing cards (Basic, Standard, Premium)
- 💡 **Why Choose Us** — feature cards plus animated counters
- 📖 **About section** with a "Read More" toggle
- ⭐ **Testimonials** — a simple auto-playing slider
- 🖼️ **Photo Gallery** with nice hover zoom effects
- 📩 **Newsletter form** with validation
- ❓ **FAQ** — expanding accordion, no libraries needed
- 📧 **Contact form** with real-time validation
- 🌙 **Dark mode** — your choice is remembered with `localStorage`
- 🖱️ **Extras** — scroll-to-top button, WhatsApp bubble (UI only), loading screen, scroll progress bar

All the JavaScript features are listed in `js/script.js` with clear section comments, so you can find and tweak each one easily.

---

## 🛠️ Tech Used

| Technology | Why I Used It |
|------------|----------------|
| **HTML5** | Semantic page structure |
| **CSS3** | Styling, Flexbox, Grid, animations |
| **Vanilla JavaScript** | All interactive behavior |
| **Google Fonts (Poppins)** | Typography |
| **Picsum Photos** | Free placeholder images |

---

## 📁 Folder Structure

```
TravelbookingWebsite/
│
├── index.html          # All the page markup
├── css/
│   └── style.css       # All the styling (variables, dark mode, responsive)
├── js/
│   └── script.js       # All the interactivity
├── images/             # Local images (logo, hero, etc.)
└── README.md           # You're reading it
```

The code is organized into clear sections with comments, so it's easy to jump to the part you want to change.

---

## 🚀 How to Run It

There are two simple ways:

**Option 1 — Just open the file:**

```bash
open index.html
```

**Option 2 — Run a local server (recommended if you're testing):**

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

That's it. No `npm install`, no config, nothing else to set up. 🎉

---

## 🎨 How to Customize It

Since everything is plain code, customizing is straightforward:

- **Change the colors** → Open `css/style.css` and look at the `:root` section. All brand colors are CSS variables, so editing them there updates the whole site. Dark mode colors are right below in `body.dark-mode`.
- **Add a new destination** → In `index.html`, copy one of the existing `.destination-card` blocks inside the destinations section and edit the name, country, price, and image. The search filter picks it up automatically.
- **Change the pricing** → Edit the `.pricing-card` blocks in the packages section.
- **Tweak the animations** → Head to `js/script.js` and search for the section you want (e.g., "ANIMATED COUNTERS" or "TESTIMONIAL SLIDER").

---

## 💡 Ideas to Take It Further

If you want to keep building on this, here are some natural next steps:

- Add a backend (Node.js, PHP, or Firebase) so bookings and messages are actually stored
- Wire up the WhatsApp button to a real chat link
- Add a blog section with travel articles
- Add a payment gateway for online bookings
- Improve SEO with structured data and real meta tags
- Add more destinations and a detail page for each one

---

## 📄 License

Free to use for learning and portfolio purposes. Happy coding! 🚀

---

*Built with a lot of coffee and curiosity ☕*
