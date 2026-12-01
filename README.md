# Lasa sa Leyte — Food Discovery Website

**Student:** Divine Mher V. Malamdag
**Course / Section:** BSIT - III
**Instructor:** Mr. James Frances C. Zamora
**Project:** Frontend Website Development Project

---

## Concept Statement

Lasa sa Leyte is a food-discovery website that celebrates the culinary heritage of Leyte, Philippines. It is made for locals who want to rediscover familiar flavors, tourists curious about Leyte's food culture, and food enthusiasts looking for regional specialties. Regional Filipino food is often poorly documented online, so the site gives each dish a browsable card and a details view with its origin, description, ingredients, and what it pairs well with. Main features include search and category filtering, a favorites list, a light/dark theme, and a validated suggestion form.

## Target Users and Key User Tasks

**Target users:** locals, tourists, and food enthusiasts interested in Leyte's local food.

**Key user tasks:**

1. Browse Leyte delicacies and find a dish by searching its name or filtering by category.
2. Open a dish to read its description, ingredients, and best pairing.
3. Save dishes to a favorites list that is still there on the next visit.
4. Switch between dark and light themes.
5. Send a food suggestion through the contact form.

## Features

- **Landing page:** hero section with the site name, a short introduction, and an "Explore Food" button that scrolls to the food grid.
- **Navigation:** a sticky navbar with links to Home, Discover, Favorites, and About. The site is a single page, so the links scroll to sections.
- **Food grid:** 20 dishes shown as cards, each with an image, name, origin, and category.
- **Search and filter:** search by dish name and filter by category. Both work together, and an empty-state message appears when nothing matches.
- **Food details:** clicking a card's image opens a modal with the description, ingredients list, and "Best Paired With". Close it with the X button or by clicking outside it.
- **Favorites:** a heart button on each card adds or removes a dish. The "My Favorites" section updates immediately and is saved in `localStorage`.
- **Light/dark theme:** a toggle in the navbar. The choice is saved in `localStorage`.
- **About section:** purpose, mission, a nested list of what visitors can discover, and a table of specialties by locality.
- **Contact / suggestion form:** name, email, and message with validation and visible error or success feedback. **This is a demonstration form; nothing is sent anywhere.**
- **Responsive layout:** the food grid goes from 4 to 3 to 2 columns, the navbar wraps on narrow screens, and the modal stacks its content on small screens.

## Tools Used

- **React 19** — functional components, JSX, props, `useState`, `useEffect`
- **Vite** — development server and build tool
- **react-icons** — Font Awesome icons (utensils, heart, sun, moon, search, close)
- **Plain CSS** — external stylesheets in `src/styles/`, one internal `<style>` block in `index.html`, and a few inline styles. No CSS framework or CSS-in-JS was used.
- **Browser `localStorage`** — to remember favorites and theme

## How to Open and Run the Project

You need [Node.js](https://nodejs.org/) installed.

```bash
# 1. Install dependencies (run inside the project folder)
npm install

# 2. Start the development server
npm run dev

# 3. Open the address shown in the terminal (usually http://localhost:5173)
```

To test the production build:

```bash
npm run build
npm run preview
```

## Known Limitations

- **The contact form is frontend-only.** It validates the input and shows a message, but nothing is sent. There is no backend or email service.
- **No database or login.** Favorites and the theme are stored only in this browser's `localStorage`, so they do not sync across devices.
- **Sample data.** The 20 dishes in `src/data/foods.js` are static data written for this project, not fetched from an API.
- **Single-page navigation.** Links scroll to sections and there are no separate routes.
- **No cart, booking, or payments.**
- **Food descriptions are general summaries.** Ingredients and pairings can vary by maker and locality.

## AI Tool Disclosure

AI tools were used for brainstorming the concept, debugging a CSS specificity issue, and explaining a React concept. All final code was written, understood, and tested by me, and I can explain it during checking.

## Credits

**Food images:** Food photography used in this project was sourced from publicly 
available web references for academic demonstration purposes. Images are the 
property of their respective owners.

Known sources include:
- Leyte Provincial Government tourism pages
- Publicly indexed food photography from travel and food blogs
- Images shared via public search results

If any image requires proper attribution or removal, please contact the author 
and it will be addressed promptly.

**Icons:** [react-icons](https://react-icons.github.io/react-icons/) (Font Awesome set).

**External links used in the site:** [Philippine tourism](https://www.tourism.gov.ph/) and [About Leyte Province](https://leyteprovince.gov.ph/about-us/).
