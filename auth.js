const inputForm = document.querySelectorAll("input")
const loginBtn = document.querySelector("button")

const loginHand = async () => {
    let username =  inputForm[0].value
    let password =  inputForm[1].value

const credentials = { username, password };
 await fetch('https://fakestoreapi.com/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(credentials)
})
  .then(response => response.json())
  .then(data => console.log(data));


}


loginBtn.addEventListener("click", loginHand)













