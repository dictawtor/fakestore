const validateUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
}
const validatePassword = (password) => {
  const passwordRegex = /^.{4,20}$/;
  return passwordRegex.test(password);
}

const validateForm = (username, password) => {
  if (!validateUsername(username)) {
    return { valid: false, message: 'Invalid username. It should be 3-20 characters long and can only contain letters, numbers, and underscores.' };
  }
  if (!validatePassword(password)) {
    return { valid: false, message: 'Invalid password. It should be at least 8 characters long and contain at least one letter and one number.' };
  }
  return { valid: true };
}
export { validateForm, validateUsername, validatePassword };

