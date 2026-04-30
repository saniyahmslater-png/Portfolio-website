

let home = {
    name: "Saniyah Slater",
    about: "I am a cybersecurity student learning programming and web development.",
    
    hobbies: ["Gaming", "Coding", "Watching anime"],

    blogs: [
        "My Coding Journey",
        "Why I Chose Cybersecurity"
    ],

    gallery: [
    "https://picsum.photos/150?1",
    "https://picsum.photos/150?2",
    "https://picsum.photos/150?3"
]
};

//courses
let courses = [
    { name: "computer science I" , learned: ["Variables", "Loops", "methods"] } , 
    { name: "Discrete Structures I", learned: ["Logic", "Sets",  "Fuctions"] },
    { name:"WelcomeDevelopment & Security", learned: ["HTML", "CSS", "JavaScript"] },
    { name: "Missouri Government", learned: ["Branches", "policies"] }, 
    { name: "Networking Basics", learned: ["LAN", "WAN", "IP"] },
    { name: "Data Structures", learned: ["Arrays", "Stacks", "Queues"] },
    { name: "Cybersecurity Basics", learned: ["Encryption", "Threats", "Firewalls"] },
    { name: "Operating Systems", learned: ["Processes", "Memory", "Threads"] },
    { name: "Database Systems", learned: ["SQL", "Tables", "Queries"] },
    { name: "Software Engineering", learned: ["Agile", "Testing", "Design"] }
];


//project
   let projects = [
  {
    title: "Password Generator",
    desc: "Creates secure passwords",
    tech: "JavaScript",
    github: "https://github.com/saniyahslater/password-generator",
    logo: "https://cdn-icons-png.flaticon.com/512/5582/5582931.png"
  },
  {
    title: "To-Do List",
    desc: "Helps manage tasks",
    tech: "HTML, CSS, JS",
    github: "https://github.com/saniyahslater/todo-list",
    logo: "https://img.magnific.com/free-vector/illustration-list_53876-28518.jpg"
  }
];

//main funciton 
function showSection(section) {
    let content = document.getElementById("content"); 

    if (section === "home") {
    content.innerHTML = "<h1>" + home.name + "</h1>";
    content.innerHTML += "<p>" + home.about + "</p>";

    // hobbies
    content.innerHTML += "<h3>Hobbies</h3>";
    for (let i = 0; i < home.hobbies.length; i++) {
        content.innerHTML += "<p>- " + home.hobbies[i] + "</p>";
    }

    // blogs
    content.innerHTML += "<h3>Blogs</h3>";
    for (let i = 0; i < home.blogs.length; i++) {
        content.innerHTML += "<p>" + home.blogs[i] + "</p>";
    }

    // gallery
    content.innerHTML += "<h3>Gallery</h3>";
    for (let i = 0; i < home.gallery.length; i++) {
        content.innerHTML += "<img src='" + home.gallery[i] + "' width='100'>";
    }
}


//courses
else if (section === "courses") { 
    content.innerHTML = "<h1>Courses</h1>";
    
    for (let i = 0; i < courses.length; i++) {
        content.innerHTML += "<h3>" + courses[i].name + "</h3>";

        for (let j = 0; j < courses[i].learned.length; j++) {
            content.innerHTML += "<p>- " + courses[i]. learned[j] + "</p>";
        }
        }
    }

//projects 
    else if (section === "projects" ) {
        content.innerHTML = "<h1>Projects</h1>";
        
        for (let i = 0; i < projects.length; i++){ 
            content.innerHTML += "<h3>" + projects[i].title + "</h3>";
            content.innerHTML += "<img src='" + projects[i].logo + "' width='100'>";
            content.innerHTML += "<p>" + projects[i].desc + "</p>";
            content.innerHTML += "<p>" + projects[i].tech + "</p>";
            content.innerHTML += "<p><a href='" + projects[i].github + "'>GitHub Link</a></p>";
        }
        
    }

//contact 
else if (section === "contact") {
 content.innerHTML = "<h1>Contact</h1>";

content.innerHTML += "<p>Email: saniyah@example.com</p>";
content.innerHTML += "<p>Phone: (optional)</p>";

content.innerHTML += "<p><a href='https://github.com/saniyahslater' target='_blank'>GitHub</a></p>";
content.innerHTML += "<p><a href='#'>Website</a></p>";
content.innerHTML += "<p><a href='#'>LinkedIn</a></p>";

content.innerHTML += "<h3>Contact Form</h3>";
content.innerHTML += '<form onsubmit="return validateForm()">';
content.innerHTML += "<input id='name' placeholder='Name'><br><br>";
content.innerHTML += "<input id='age' placeholder='Age'><br><br>";
content.innerHTML += "<button type='submit'>Submit</button>";
content.innerHTML += "</form>";
}
}

function validateForm() {
    let name = document.getElementById("name"). value;
    let age = document.getElementById("age").value;

    if (name === "" || age === "") {
        alert("Fill all fields");
        return false; 
    } else {
        alert("Form submitted");
        return true;
    }

    }


