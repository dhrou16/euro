export const ADMIN_USER = "ahmmedramadan";
export const ADMIN_PASS = "ahmmedramadan_";

export const getUsers = () => {
  const stored = localStorage.getItem("euro_users");
  return stored ? JSON.parse(stored) : [];
};

export const saveUsers = (users) => {
  localStorage.setItem("euro_users", JSON.stringify(users));
};

export const getProducts = () => {
  const stored = localStorage.getItem("euro_products");
  return stored ? JSON.parse(stored) : [];
};

export const saveProducts = (products) => {
  localStorage.setItem("euro_products", JSON.stringify(products));
};