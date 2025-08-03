const countryCodes = {
  IN: { code: "+91", digits: 10 },
  US: { code: "+1", digits: 10 },
  UK: { code: "+44", digits: 10 },
  CA: { code: "+1", digits: 10 },
  AU: { code: "+61", digits: 9 },
};

const form = document.getElementById('questionnaireForm');
const locationSelect = document.getElementById('location');
const countryCodeInput = document.getElementById('countryCode');
const mobileInput = document.getElementById('mobile');
const dobInput = document.getElementById('dob');
const ageInput = document.getElementById('age');

// Set max DOB to today
dobInput.max = new Date().toISOString().split('T')[0];

// Auto-calculate age
dobInput.addEventListener('change', () => {
  const dob = new Date(dobInput.value);
  const now = new Date();

  if (!isNaN(dob.getTime())) {
    let age = now.getFullYear() - dob.getFullYear();
    const birthdayPassed =
      now.getMonth() > dob.getMonth() ||
      (now.getMonth() === dob.getMonth() && now.getDate() >= dob.getDate());

    if (!birthdayPassed) age--;
    ageInput.value = age;
  }
});

// Update country code and validation
let requiredDigits = 0;
locationSelect.addEventListener('change', () => {
  const selected = locationSelect.value;
  if (countryCodes[selected]) {
    countryCodeInput.value = countryCodes[selected].code;
    requiredDigits = countryCodes[selected].digits;
  } else {
    countryCodeInput.value = '';
    requiredDigits = 0;
  }
});

// Allow only digits
mobileInput.addEventListener('input', () => {
  mobileInput.value = mobileInput.value.replace(/\D/g, '');
});

// Submit handler
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const dob = dobInput.value;
  const email = document.getElementById('email').value.trim();
  const mobile = mobileInput.value.trim();

  if (!fullName || !dob || !email || !mobile) {
    alert('Please fill in all required fields.');
    return;
  }

  if (requiredDigits > 0 && mobile.length !== requiredDigits) {
    alert(`Mobile number must be exactly ${requiredDigits} digits for the selected country.`);
    return;
  }

  alert('Form submitted successfully!');
});
