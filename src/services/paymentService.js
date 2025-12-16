export const initiatePayment = async (amount) => {
  const token = localStorage.getItem("token");

  await fetch("http://localhost:8000/mpesa/pay", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount, phone: "254115222742" }),
  });

  alert("Mpesa prompt sent!");
};
 