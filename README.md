# Manish Kumar Aada — Developer Portfolio

Modern, responsive developer portfolio built with clean **HTML5, CSS3, JavaScript, and PHP** — zero build step required!

## 1. Local Par Check Kaise Karein (WAMP)
1. WAMP Server start karein (green icon in taskbar).
2. Browser me open karein:
   - Portfolio: `http://localhost/portfolio/`
   - Printable Resume: `http://localhost/portfolio/resume.html`
3. Test features:
   - Dark / Light theme toggle (top right)
   - Project filter tabs (`All`, `Laravel & PHP`, `Node.js`, `Full-Stack`, `APIs & SaaS`)
   - Click **View Case Study** on any project to inspect the modal
   - Submit the Contact form — local submissions safely save in `data/messages.jsonl` (browser access blocked via `.htaccess`)

## 2. Live Karne Se Pahle Checklist (Update These!)
Saari main settings ek hi file me hain: **`assets/js/data.js`**

- [ ] **Contact Details**: Update `email`, `phone`, `location`, `github`, and `linkedin` in `assets/js/data.js`.
- [ ] **Profile Photo (Optional)**: Apni photo `assets/images/profile.jpg` par rakhein aur `assets/js/data.js` me `avatarUrl: 'assets/images/profile.jpg'` set karein.
- [ ] **Projects (6+)**: Update real project titles, descriptions, `liveUrl`, and `repoUrl` in `assets/js/data.js`.
- [ ] **Experience**: Update company names & exact dates in `assets/js/data.js` and `resume.html`.
- [ ] **Contact Form Live Email**: `contact.php` me `$RECIPIENT_EMAIL` update karein aur `$SEND_EMAIL_ON_LIVE = true;` kar dein (ya Formspree / SMTP attach kar sakte hain).
- [ ] **SEO / Social**: `index.html` me `<meta property="og:url">` aur `<meta name="description">` verify karein.

## 3. Folder Structure
```text
portfolio/
├── index.html          # Main portfolio website
├── resume.html         # Print / PDF ready CV
├── contact.php         # Secure PHP contact endpoint
├── .htaccess           # Apache security headers & log protection
├── assets/
│   ├── css/style.css   # Complete dark + light responsive design system
│   ├── js/data.js      # Easy single-file configuration
│   ├── js/main.js      # Interactivity, filtering, modal & AJAX form
│   └── images/         # Project UI showcase mockups
└── data/
    └── .htaccess       # Blocks public browser access to messages.jsonl
```
