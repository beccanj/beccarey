// export const loginUser = async (username) => {
//   const res = await fetch("http://localhost:8000/login", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username }),
//   });

//   const data = await res.json();
//   return data.access_token;
// };

// export const registerUser = async (username) => {
//   await fetch("http://localhost:8000/users/", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username }),
//   });
// };
