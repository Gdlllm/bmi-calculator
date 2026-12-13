// client-side check before the form is sent to the server
const form = document.getElementById('bmiForm');
const message = document.getElementById('message');

form.addEventListener('submit', function (event) {
  const weight = Number(document.getElementById('weight').value);
  const height = Number(document.getElementById('height').value);

  if (!(weight > 0) || !(height > 0)) {
    event.preventDefault(); // stop sending the form
    message.textContent = 'Please enter weight and height as positive numbers.';
    alert('Invalid input: weight and height must be positive numbers.');
  } else {
    message.textContent = '';
  }
});
