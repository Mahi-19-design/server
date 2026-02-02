const express = require("express");

const app = express();

const users = [
  { id: 1, name: "Arjun", role: "student" },
  { id: 2, name: "Priyesha", role: "mentor" },
  {id:3 , name:"mahi" , role : "student"},
  {id:4 , name : "vishwa" , role: "student"},
  {id:5 , name : "shruti" , role : "mentor"}
];

app.get("/", (req, res) => {   // it is known as route
  res.send("Hey !!! Its Mahi patel here");
});

app.get("/route_2", (req, res) => {
  res.send("Express server is running on another route named route_2");
});

app.get("/users", (req, res) => {
  res.status(200).json(users);
});

app.get("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});

