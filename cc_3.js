const customers = [
  {
    name: "Maria Poly",
    email: "maria@gmail.com",
    purchases: ["cookie", "cake"]
  },
   {
    name: "Grace Gem",
    email: "grace@example.com",
    purchases: ["cupcake", "utensils"]
  },
  {
    name: "Mike Palmer",
    email: "mike@example.com",
    purchases: ["cake"]
  }
];

customers.push({
  name: "Sarah David",
  email: "sarah@example.com",
  purchases: ["donut", "brownie"]
});

customers[0].email = "newemail@example.com";
customers[0].purchases.push("brownie"); 

customers.shift();
console.log(customers);

customers.forEach(customer => {
  console.log(
    `Name: ${customer.name}, Email: ${customer.email}, Total purchases: ${customer.purchases.length}`
  );
});


