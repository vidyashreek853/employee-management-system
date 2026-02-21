window.onload = loadEmployees;

async function addEmployee() {
  await fetch("/api/employees", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      first_name: fname.value,
      last_name: lname.value,
      email: email.value,
      phone: phone.value,
      hire_date: date.value
    })
  });

  loadEmployees();
}

async function loadEmployees() {
  const res = await fetch("/api/employees");
  const data = await res.json();

  list.innerHTML = "";

  data.forEach(emp => {
    list.innerHTML += `<p>${emp.first_name} - ${emp.email}</p>`;
  });
}