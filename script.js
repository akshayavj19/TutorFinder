function goToTutor() {
    window.location.href = "tutor.html";
}

function goToStudent() {
    window.location.href="student.html"
}

function submitTutor(event) {
    event.preventDefault();
    let contact=document.querySelector('input[placeholder="Contact Number"]').value;
    if(!/^[0-9]{10}$/.test(contact)){
        alert("Enter a valid phone no.");
        return;
    }
    alert("Profile Added Successfully !!!");
}
function goback(){
    window.location.href="index.html";
}