export function validateEmail(email) {
  if (!email || typeof email !== "string") {
    return false;
  }
  const simpleEmailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return simpleEmailRegex.test(email.trim());
}

export function validatePassword(password) {
  if (!password || typeof password !== "string") {
    return false;
  }
  return password.trim().length >= 6;
}

export function validateUsername(username) {
  if (!username || typeof username !== "string") {
    return false;
  }
  return username.trim().length >= 3;
}
