document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = document.getElementById("age").value;

  // Basic validation
  if (name === "" || email === "" || age === "") {
    alert("All fields are required");
    return;
  }

  const studentData = {
    name,
    email,
    age
  };

  // Send data to backend
  fetch("http://localhost:3000/addStudent", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(studentData)
  })
    .then(res => res.json())
    .then(data => alert(data.message))
    .catch(err => console.log(err));
});
