import { postData } from "../utils/httpreq.js";
import { setCookie } from "../utils/cookie.js";
import { validateForm } from "../utils/validation.js";
const inputForm = document.querySelectorAll("input");
const loginBtn = document.querySelector("button");

const loginHand = async () => {
  let username = inputForm[0].value;
  let password = inputForm[1].value;
  const { valid, message } = validateForm(username, password);
  if (!valid) {
    alert(message);
    return;
  }

  const data = { username, password };
  const response = await postData("auth/login", data);
  setCookie(response.token)
  location.assign("index.html")

};

const init =()=>{
  const cookie =document.cookie; 
  if (cookie) {
    location.assign("index.html")
    
  } else {
    
  }
}

loginBtn.addEventListener("click", loginHand);
document.addEventListener("DOMContentLoaded", init)