
const btnlogin=document.getElementById("Loginbtn");

btnlogin.addEventListener("click",handlelogin);
function handlelogin(){
    btnlogin.textContent="Loading ...";
    setTimeout(()=>{
        window.location.href="/src/view/login.html";
       
    },850);
}