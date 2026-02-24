const express = require("express");

const app = express();

const students = [
  {
    id: 1,
    name: "Aarav Sharma",
    branch: "CSE",
    semester: 8,
    cgpa: 9.3
  },
  {
    id: 2,
    name: "Ishita Verma",
    branch: "IT",
    semester: 7,
    cgpa: 8.9
  },
  {
    id: 3,
    name: "Rohan Kulkarni",
    branch: "ECE",
    semester: 6,
    cgpa: 8.4
  },
  {
    id: 4,
    name: "Meera Iyer",
    branch: "CSE",
    semester: 8,
    cgpa: 9.1
  },
  {
    id: 5,
    name: "Kunal Deshmukh",
    branch: "IT",
    semester: 5,
    cgpa: 7.8
  },
  {
    id: 6,
    name: "Ananya Reddy",
    branch: "CSE",
    semester: 6,
    cgpa: 8.7
  },
  {
    id: 7,
    name: "Vikram Patil",
    branch: "ECE",
    semester: 7,
    cgpa: 8.2
  },
  {
    id: 8,
    name: "Priyanka Nair",
    branch: "AI",
    semester: 4,
    cgpa: 8.8
  },
  {
    id: 9,
    name: "Harsh Mehta",
    branch: "Data Science",
    semester: 5,
    cgpa: 8.0
  },
  {
    id: 10,
    name: "Neha Gupta",
    branch: "CSE",
    semester: 6,
    cgpa: 7.9
  }
];


app.get("/", (req, res) => {
  res.send("Express server is running");
});


app.get("/students",(req,res)=>{
         res.send(students)
});

app.get("/students/topper", (req,res)=>{
   

  let topper = students[0]


  for(let i=0;i< students.length;i++){
    if(students[i].cgpa>topper.cgpa ){
      topper= students[i];
    }
  }


  res.status(200).send(topper)
});

app.get("/students/average",(req,res)=>{

  let sum=0;
  for(let i=0;i<students.length;i++){
    sum+=students[i].cgpa;
  }
  let average=sum/students.length;
   

  res.status(200).send(average);

});

app.get("/students/total",(req,res)=>{
  res.status(200).send(students.length)


});

app.get("/students/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = students.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});


app.get("/students/branch/:branchName", (req, res) => {

  let branchName = req.params.branchName;

  let result = [];

  for (let i = 0; i < students.length; i++) {

    if (students[i].branch == branchName) {

      result.push(students[i]);

    }

  }

  res.status(200).json(result);

});

app.get("/students/semester/:sem", (req, res) => {
  let sem = Number(req.params.sem);

  let result = [];

  for (let i = 0; i < students.length; i++) {
    if (students[i].semester == sem) {
      result.push(students[i]);
    }
  }

  res.status(200).json(result);
});


app.listen(3000, () => {
  console.log("Server started on port 3000");
});