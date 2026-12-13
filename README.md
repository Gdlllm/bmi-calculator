# Assignment 1: BMI Calculator with Node.js and Express

**Name:** Dinmukhamed Tamdybek
**Group:** SE-2512

## Objective

The goal of this assignment is to learn the basics of server-side programming with Node.js: creating a server, routing, handling GET and POST requests, and validating user input on the server. The result is a small BMI (Body Mass Index) calculator web service built with Express.

## Project Structure

```
bmi-calculator/
├── server.js          # Express server, middleware, routes and BMI logic
├── public/
│   ├── index.html     # page with the BMI form (GET /)
│   ├── style.css      # styles for the form and the color-coded result
│   └── script.js      # client-side check of the inputs
├── screenshots/       # screenshots for this report
├── package.json
├── .gitignore         # node_modules is not uploaded to GitHub
└── README.md
```

## How to Run

```
npm install
node server.js
```

Then open http://localhost:3000 in the browser.

---

## Step 1: Create a new Node.js project

I checked that Node.js and npm are installed (`node -v`, `npm -v`), created the project folder, initialized it with `npm init -y` and installed Express with `npm install express`. After that the project has `package.json`, `package-lock.json` and the `node_modules` folder. Express appears in the `dependencies` of `package.json`. I also added a `start` script, so the server can be started with `npm start` too.

![Step 1: Create a new Node.js project](screenshots/01-project-setup.png)

## Step 2: Create an Express server

In `server.js` I import Express, create the app with `express()` and start it with `app.listen(3000)`. When the server starts, it prints the address to the console.

```js
const express = require('express');
const app = express();
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
```

![Step 2: Create an Express server](screenshots/02-server-start.png)

## Step 3: Middleware and request parsing

I added two built-in middleware functions before the routes:

- `express.urlencoded({ extended: true })` reads the data of the HTML form sent with POST and puts it into `req.body`. Without it `req.body` would be empty.
- `express.static('public')` serves the files from the `public` folder (`index.html`, `style.css`, `script.js`).

```js
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
```

## Step 4: GET / – the BMI form

The `GET /` route sends the page `public/index.html`. The page has a form with two number fields, `weight` (kg) and `height` (m). The form uses `method="POST"` and `action="/calculate-bmi"`, so the data goes to the calculation route. The `name` attributes of the inputs become the keys in `req.body`. Under the form there is a small table that shows the BMI categories with their colors.

```js
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
```

![Step 4: GET / – the BMI form](screenshots/03-form.png)

## Step 5: POST /calculate-bmi – calculation and result

The `POST /calculate-bmi` route takes `weight` and `height` from `req.body`, validates them, calculates the BMI and sends back a page with the result.

The logic is split into small helper functions so the route stays short:

- `calculateBMI(weight, height)` uses the formula **BMI = weight (kg) / height² (m)**.
- `getCategory(bmi)` returns the category name and a CSS class for the color.
- `isValidNumber(value)` is used for validation.
- `makePage(title, content)` builds the HTML page for the result.

Categories:

| BMI | Category | Color |
|-----|----------|-------|
| < 18.5 | Underweight | blue |
| 18.5 – 24.9 | Normal weight | green |
| 25 – 29.9 | Overweight | yellow |
| ≥ 30 | Obese | red |

In the code I check `bmi < 25` and `bmi < 30` instead of `< 24.9` and `< 29.9`. With the original numbers, a value like 24.95 would not belong to any category. This way every BMI value gets exactly one category.

The BMI is shown with one decimal place (`bmi.toFixed(1)`), and the result block gets the CSS class of its category, so the color changes.

**Underweight** (50 kg, 1.80 m → BMI 15.4):

![Step 5: Underweight result](screenshots/04-underweight.png)

**Normal weight** (70 kg, 1.75 m → BMI 22.9):

![Step 5: Normal weight result](screenshots/05-normal.png)

**Overweight** (85 kg, 1.75 m → BMI 27.8):

![Step 5: Overweight result](screenshots/06-overweight.png)

**Obese** (100 kg, 1.70 m → BMI 34.6):

![Step 5: Obese result](screenshots/07-obese.png)

## Step 6: Input validation

Validation works on two levels.

**Client side** (`public/script.js`): before the form is sent, the script checks that weight and height are positive numbers. If not, it stops the form with `event.preventDefault()`, shows an alert and a red message under the inputs.

![Step 6: Client-side validation](screenshots/08-client-validation.png)

**Server side** (`server.js`): the browser check can easily be skipped (for example with DevTools or by sending the request directly), so the server checks the data again. Both values must be present, must be finite numbers (`Number.isFinite`) and must be strictly greater than 0. If something is wrong, the server answers with status **400 Bad Request** and an error page.

```js
function isValidNumber(value) {
  if (value === undefined || value.trim() === '') {
    return false;
  }
  const number = Number(value);
  return Number.isFinite(number) && number > 0;
}
```

To make this screenshot I removed the browser check and sent a negative weight. The server returned the error page:

![Step 6: Server-side validation](screenshots/09-server-validation.png)

## Step 7: User interface and styling

`public/style.css` contains all the styles:

- the form is placed in a white card in the center of the page;
- input fields and buttons have padding, rounded corners and a hover/focus effect;
- the result block is color-coded: blue for Underweight, green for Normal, yellow for Overweight and red for Obese;
- the page is responsive: the card has `max-width: 420px` and `width: 100%`, and the HTML has the viewport meta tag, so it also looks fine on a phone.

![Step 7: Mobile view](screenshots/10-mobile.png)

## Testing

| Input (weight, height) | Expected | Result |
|---|---|---|
| 50, 1.80 | BMI 15.4, Underweight | OK |
| 70, 1.75 | BMI 22.9, Normal weight | OK |
| 85, 1.75 | BMI 27.8, Overweight | OK |
| 100, 1.70 | BMI 34.6, Obese | OK |
| empty weight | error 400 | OK |
| -5, 1.70 | error 400 | OK |
| abc, 1.70 | error 400 | OK |
| 70, 0 | error 400 | OK |

## Summary

In this assignment I built a BMI calculator web service with Node.js and Express. First I set up the project with npm and installed Express. Then I created the server on port 3000, added middleware for parsing form data and for static files, and made two routes: `GET /` for the form and `POST /calculate-bmi` for the calculation. I split the logic into small functions to keep the code readable, and I added validation both in the browser and on the server.

The main things I learned are how routing works in Express, the difference between GET and POST requests, why `express.urlencoded` is needed to read `req.body`, and why the server has to validate data even if the browser already checks it. The small problem I found was the gap between 24.9 and 25 in the category ranges, which I solved by using `< 25` and `< 30` in the code.
