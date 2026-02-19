import { postData } from "./utils/httpreq.js";
import { setCookie } from "./utils/cookie.js";
const inputForm = document.querySelectorAll("input");
const loginBtn = document.querySelector("button");

const loginHand = async () => {
  let username = inputForm[0].value;
  let password = inputForm[1].value;

  const data = { username, password };
  const response = await postData("auth/login", data);
  setCookie(response.token)
 location.assign("/index.html")
};

loginBtn.addEventListener("click", loginHand);
