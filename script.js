const students=[
{
name:"Salmaan Ahmed",
marks:"38%",
class:"3rd",
address:"India"
},
{
name:"Riya Sharma",
marks:"85%",
class:"10th",
address:"Delhi"
},
{
name:"Rohan Patel",
marks:"70%",
class:"12th",
address:"Mumbai"
},
{
name:"Priya Singh",
marks:"95%",
class:"8th",
address:"Bangalore"
},
{
name:"Ankit Gupta",
marks:"60%",
class:"9th",
address:"Kolkata"
},
{
name:"Neha Verma",
marks:"80%",
class:"11th",
address:"Chennai"
},
{
name:"Manoj Kumar",
marks:"75%",
class:"10th",
address:"Hyderabad"
},
{
name:"Pooja Mishra",
marks:"88%",
class:"12th",
address:"Pune"
},
{
name:"Rajesh Singhania",
marks:"92%",
class:"9th",
address:"Jaipur"
},
{
name:"Arjun Singh",
marks:"91%",
class:"12th",
address:"Patna"
},
{
name:"Vikash Kumar",
marks:"55%",
class:"7th",
address:"Ranchi"
},
{
name:"Aditi Mishra",
marks:"97%",
class:"10th",
address:"Varanasi"
},
{
name:"Deepak Sharma",
marks:"64%",
class:"8th",
address:"Gwalior"
},
{
name:"Nisha Gupta",
marks:"86%",
class:"11th",
address:"Surat"
},
{
name:"Harsh Raj",
marks:"78%",
class:"9th",
address:"Noida"
}
];

let container =
document.getElementById("studentContainer");

let search =
document.getElementById("search");

let resultText =
document.getElementById("resultText");

function showStudents(data){
container.innerHTML="";

data.map((student)=>{
let card=document.createElement("div");
card.className="card";
card.innerHTML=`
<p>Student Name: ${student.name}</p>
<p>Marks: ${student.marks}</p>
<p>Class: ${student.class}</p>
<p>Address: ${student.address}</p>
`;
container.appendChild(card);
});
}

showStudents(students);

search.addEventListener("input",(e)=>{
let value=e.target.value.toLowerCase();
let result=students.filter((student)=>{
return student.name.toLowerCase().includes(value);
});
if(value===""){
resultText.innerHTML="";
}
else{
resultText.innerHTML=
`Search Results for ${e.target.value}....`;
}
showStudents(result);
});