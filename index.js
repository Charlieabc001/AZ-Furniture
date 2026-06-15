
document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get all input values
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const tel = document.getElementById("tel").value.trim();
  const dob = document.getElementById("dob").value;
  const country = document.getElementById("country").value;
  const biodata = document.getElementById("biodata").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const image = document.getElementById("image").files[0];

  // Validation
  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  if (!image || !image.type.startsWith("image/")) {
    alert("Please upload a valid image.");
    return;
  }

  // Display the data
  const reader = new FileReader();
  reader.onload = function () {
    const imageUrl = reader.result;

    document.getElementById("output").innerHTML = `
      <h3>Submitted Information:</h3>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Tel:</strong> ${tel}</p>
      <p><strong>Date of Birth:</strong> ${dob}</p>
      <p><strong>Country:</strong> ${country}</p>
      <p><strong>Biodata:</strong> ${biodata}</p>
      <p><strong>Uploaded Image:</strong><br><img src="${imageUrl}" width="150" style="margin-top:10px;"></p>
    `;
  };
  reader.readAsDataURL(image);
});

