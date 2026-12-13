// BMI Calculator - Assignment 1
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
// reads data from HTML form (POST) and puts it into req.body
app.use(express.urlencoded({ extended: true }));
// gives files from the "public" folder (css, js)
app.use(express.static(path.join(__dirname, 'public')));


// Helper functions

// BMI = weight (kg) / height^2 (m)
function calculateBMI(weight, height) {
  return weight / (height * height);
}

// returns category name and css class for the result
function getCategory(bmi) {
  if (bmi < 18.5) {
    return { name: 'Underweight', className: 'underweight' };
  } else if (bmi < 25) {
    return { name: 'Normal weight', className: 'normal' };
  } else if (bmi < 30) {
    return { name: 'Overweight', className: 'overweight' };
  } else {
    return { name: 'Obese', className: 'obese' };
  }
}

// value must be present, a finite number and greater than 0
function isValidNumber(value) {
  if (value === undefined || value.trim() === '') {
    return false;
  }
  const number = Number(value);
  return Number.isFinite(number) && number > 0;
}

// builds a simple HTML page around the content
function makePage(title, content) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="card">
        ${content}
      </div>
    </body>
    </html>
  `;
}


// Routes

// GET / - shows the form
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST /calculate-bmi - checks input, calculates BMI and shows the result
app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;

  // server-side validation
  if (!isValidNumber(weight) || !isValidNumber(height)) {
    const errorHtml = `
      <h1>Invalid input</h1>
      <p class="error">Weight and height must be numbers greater than 0.</p>
      <a class="button" href="/">Go back</a>
    `;
    return res.status(400).send(makePage('Error', errorHtml));
  }

  const bmi = calculateBMI(Number(weight), Number(height));
  const category = getCategory(bmi);

  const resultHtml = `
    <h1>Your Result</h1>
    <p>Weight: ${weight} kg, Height: ${height} m</p>
    <div class="result ${category.className}">
      <p class="bmi-value">BMI: ${bmi.toFixed(1)}</p>
      <p>Category: ${category.name}</p>
    </div>
    <a class="button" href="/">Calculate again</a>
  `;
  res.send(makePage('BMI Result', resultHtml));
});


// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
