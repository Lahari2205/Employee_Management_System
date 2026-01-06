export const isValidEmail = (email) =>
  /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);

export const isValidPassword = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-={}[\]|\\:;"'<>,./])[A-Za-z\d@$!%*?&#^()_+\-={}[\]|\\:;"'<>,./]{8,}$/.test(password);

export const isValidPhone = (phone) =>
  /^[0-9]{10}$/.test(phone);
