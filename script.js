const btn = document.getElementById("btn");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const age = document.getElementById("age");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const users = document.getElementById("users")

const firstNamePattern = /^[a-zA-Z]{3,}$/;
const lastNamePattern = /^[a-zA-Z]{3,}$/;
const agePattern = /^[0-9]{1,3}$/;
const phonePattern = /^\+380[0-9]{9}$/;
const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

const arrayUsers = [];
function User(firstName, lastName, age, phone, email) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.phone = phone;
  this.email = email;
  return this;
}

btn.addEventListener("click", function () {
  if (firstNamePattern.test(firstName.value) && lastNamePattern.test(lastName.value) && agePattern.test(age.value) && phonePattern.test(phone.value) && emailPattern.test(email.value)) {
    arrayUsers.push(
      new User(
        firstName.value,
        lastName.value,
        age.value,
        phone.value,
        email.value
      )
    );

    const card = document.createElement("div")
    card.style.backgroundColor = "#fffcb8"
    card.style.padding = "15px"
    users.appendChild(card); 

    const name1 = document.createElement("h1")
    name1.innerText = `First Name: ${firstName.value}`
    card.appendChild(name1);

    const name2 = document.createElement("h1")
    name2.innerText = `Last Name: ${lastName.value}`
    card.appendChild(name2);

    const age1 = document.createElement("h1")
    age1.innerText = `Age: ${age.value}`
    card.appendChild(age1);

    const phone1 = document.createElement("h1")
    phone1.innerText = `Phone: ${phone.value}`
    card.appendChild(phone1);

    const email1 = document.createElement("h1")
    email1.innerText = `Email: ${email.value}`
    card.appendChild(email1);

    firstName.value = ""
    lastName.value = ""
    age.value = ""
    phone.value = ""
    email.value = ""

  } else {
    alert("First Name length: 3+, Last Name: length 3+, Age: 1+, Phone: +380XXXXXXXXX, Email: xxxxx@gmail.com")
  }
});
