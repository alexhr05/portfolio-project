# Alex Hristov – Portfolio

Personal portfolio website of Alex Hristov, software developer and computer science student at Sofia University. It presents my projects in AI, web, mobile and game development, including several national NOIT award winners.

## Tech stack

- [React 18](https://react.dev/) (Create React App)
- [React Router 6](https://reactrouter.com/) for page navigation
- [Material UI 6](https://mui.com/) for components and styling
- [Express](https://expressjs.com/) for serving the production build (`server.js`)

## Project structure

```
public/            HTML template, favicon and app icons
src/
  index.js         App entry point and MUI theme
  route.js         All page routes
  Components/      Shared layouts (root layout, project details layout)
  Pages/           Home, Projects, 404 and one page per project
  Images/          Screenshots and technology logos
server.js          Serves the build folder in production
```

## Running locally

```bash
npm install
npm start          # development server on http://localhost:3000
```

## Production build

```bash
npm run build      # creates an optimized build in /build
node server.js     # serves /build on http://localhost:3000 (or $PORT)
```

## Adding a new project

1. Add the screenshots to `src/Images/`.
2. Create a page in `src/Pages/` using `ProjectDetailsLayout` (see any existing project page).
3. Add the route in `src/route.js`.
4. Add a card for it to the `items` list in `src/Pages/Projects.js`.
