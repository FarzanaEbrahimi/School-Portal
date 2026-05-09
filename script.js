//Home Page Element
const stdName = document.getElementById('name');
const age = document.getElementById('age');
const gradeLevel = document.getElementById('gradeLevel')

const form = document.getElementById('form');
const errorElement = document.getElementById('error')
const welcomeMessage = document.getElementById('welcomeMessage')
const studentTableBody = document.getElementById('studentTableBody')
const resetBtn = document.getElementById('resetBtn')

//Profile Page Element
const studentInfo = document.getElementById('studentInfo')
const contactInfo = document.getElementById('contactInfo')

const showEmailBtn = document.getElementById('showEmail')
const showPhoneBtn = document.getElementById('showPhone')
const hideContactBtn = document.getElementById('hideContact')

const statusInput = document.getElementById('statusInput')
const updateStatusBtn = document.getElementById('updateStatusBtn')

//Student Object
let student ={
    name:"Amina",
    age: 18,
    grade: "12",
    status:"Active",
    email:"Amina@gmail.com",
    phone:"0788457659"
};
//Reset Button
if(resetBtn){
    resetBtn.addEventListener('click', () => {
        stdName.value = '';
        age.value = '';
        gradeLevel.value = '';

        errorElement.innerText = '';
        welcomeMessage.innerText= '';
        
    });
}

//Enrollment form
if(form){
    form.addEventListener('submit', (e) => {

        e.preventDefault();

        let messages = []
        if(stdName.value === '' || age.value === '' || gradeLevel.value === ''){
        messages.push('All information is required, please fill out all of them! ');
        }
        //show Error
        if(messages.length > 0){
        errorElement.innerText = messages.join(', ')

        }
        //success
        else{
            errorElement.innerText = '';

            //Update Sudent Object
            student = {
            name: stdName.value,
            age: age.value,
            grade: gradeLevel.value,
            status: "Active",
            email:"amina@gmail.com",
            phone:"07893953546"
        };
        //Welcome Message
        welcomeMessage.innerText = `Welcome ${student.name} to Nesvan Jebrail HighSchool !`;

        //Add student to table
        studentTableBody.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.grade}</td>
        </tr>
        `;
    }


    });
}
//Profile Page
if(studentInfo){
    studentInfo.innerHTML = `
        <h3>${student.name}</h3>
        <p>Age: ${student.age}</p>
        <p>Grade: ${student.grade}</p>
        <p>Status: ${student.status}</p>
    `;
}

//Show Email
if(showEmailBtn){
    showEmailBtn.addEventListener('click', ()=>{
        if(!contactInfo.innerHTML.includes(student.email)){
            contactInfo.innerHTML+= `<p> Email: ${student.email}</p>`;
        }
        
    });
}

//Show Phone
if(showPhoneBtn){
    showPhoneBtn.addEventListener('click', () =>{
        if(!contactInfo.innerHTML.includes(student.phone)){
            contactInfo.innerHTML+= `<p> Phone: ${student.phone}</p>`;
        }
    

});

}

//Hide Contact
if(hideContactBtn){
    hideContactBtn.addEventListener('click', ()=> {
    contactInfo.innerText='';
});

}

//Update Status
if(updateStatusBtn){
    updateStatusBtn.addEventListener('click', ()=>{
    const newStatus = statusInput.value;
    //validation
    if(newStatus.trim() === ""){
        alert('please enter status');
    }
    //Update status
    else{
        student.status = newStatus;
        studentInfo.innerHTML = `
        <h3>${student.name}</h3>
        <p>Age: ${student.age}</p>
        <p>Grade Level: ${student.grade} </p>
        <p>Status: ${student.status}</p>
        `;
    }
});

}
//Courses Page
//courses Element
const coursesContainer = document.getElementById('coursesContainer');
const courseDetails = document.getElementById('courseDetails');
const courseForm = document.getElementById('courseForm');
const courseName = document.getElementById('courseName');
const instructor = document.getElementById('instructor');
const courseGrade = document.getElementById('courseGrade');
const description = document.getElementById('description');
const imageUrl = document.getElementById('imageUrl');
const filterButtons = document.querySelectorAll('.filter-button');

//courses array
const courses = [
    {
        name:"Mathmatics",
        instructor:"Ms. Nabavi",
        grade: "10",
        description: " Learn Algebra and Algorithm.",
        image:"77.jfif"
    },
    {
        name:"Phisics",
        instructor:"Ms. Hussaini",
        grade: "11",
        description: " Study motion and energy.",
        image:"88.jfif"

    },
    {
        name:"English",
        instructor:"Ms. Mosavi",
        grade: "11",
        description: " Delope your speaking skill.",
        image:"99.jfif"
    }
];
//Render Courses function
function renderCourses(courseList){
    if(!coursesContainer) return;
    coursesContainer.innerHTML='';
    for(let course of courseList){
        coursesContainer.innerHTML +=`
        <div class="course-card">
            <img src="${course.image}" alt="${course.name}">
            <h3>${course.name}</h3>
            <p>Instructor: ${course.instructor}</p>
            <p>Grade: ${course.grade}</p>
            <button class="details-btn" data-name="${course.name}" data-instructor="${course.instructor}" data-grade="${course.grade}" data-description="${course.description}" data-image="${course.image}">
            View Course Details
            </button>
        </div>`;
        
        
    }
    addDetailsEvent();

}
//Details Button
function addDetailsEvent(){
    const detailsButton = document.querySelectorAll('.details-btn');
    detailsButton.forEach((button)=>{
        button.addEventListener('click', ()=>{
            if(courseDetails){
             courseDetails.innerHTML = `
            <div class="details-card">

                <img src="${button.dataset.image}" alt="${button.dataset.name}" class="details-image">

                <div class="details-content">

                <h2>${button.dataset.name}</h2>

                <p><strong>Instructor:</strong> ${button.dataset.instructor} </p>

                <p><strong>Grade:</strong> ${button.dataset.grade}</p>

                <p><strong>Description:</strong>${button.dataset.description}</p>

                </div>

            </div>
`;

            }
            
        });
    });

    }
    //Initial Render
    if(coursesContainer){
        renderCourses(courses);
    }
    //Add New Course
    if(courseForm){
        courseForm.addEventListener('submit', (e)=>{
            e.preventDefault();
            if(
                courseName.value.trim() === '' || instructor.value.trim() === '' || courseGrade.value.trim() === '' || description.value.trim() === '' || imageUrl.value.trim() === ''
            ){
                alert('Please fill all fields');
            }else{
                const newCourse = {
                    name: courseName.value.trim(),
                    instructor:instructor.value.trim(),
                    grade:courseGrade.value.trim(),
                    description:description.value.trim(),
                    image:imageUrl.value.trim()

                };
                courses.push(newCourse);
                renderCourses(courses);
                courseForm.reset();
            }

        });
    }
    //filter Courses
    filterButtons.forEach((button) => {
        button.addEventListener('click', ()=>{
            const selectedGrade = button.dataset.grade;

            //show all courses
            if(selectedGrade === "all"){
                renderCourses(courses);
            }
            //Filter courses
            else{
                const filteredCourses = courses.filter((course)=>{
                    return course.grade === selectedGrade;
                });
                renderCourses(filteredCourses);
            }
        });
    });
//Contact Page Element
const contactForm = document.getElementById('contactForm');
const contactName = document.getElementById('contactName');
const contactEmail = document.getElementById('contactEmail');
const contactMessage = document.getElementById('contactMessage');
const contactResponse = document.getElementById('contactResponse');

// Contact Form
function resetContactForm() {
    contactForm.reset();
}
if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        // Validation
        if(contactName.value.trim() === '' || contactEmail.value.trim() === '' || contactMessage.value.trim() === ''){
            alert('Please fill all fields.');
        }else{
            contactResponse.style.display = "block";
            contactResponse.innerHTML = `✔ Message sent successfully!`;
            resetContactForm();
        }

    });

}


