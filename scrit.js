console.log("js connected")
let btn= document.getElementById("submit");

btn.addEventListener("click",()=>{
    let nam= document.getElementById("name").value;
    let age=document.getElementById("age").value;
    let dis=document.getElementById("display");
    dis.style.backgroundColor="yellow";
    
    
    if (nam=="" || age==""){
        alert("an input field is empty");
    }else if(age<0){
        alert("age can't be less than 0");
    }
    else{
        dis.textContent=`my name is ${nam} and i am ${age} years old`;
    }

    
    
    
});

let input_ply= document.getElementById("pl_name");
let favPlyBtn= document.getElementById("favPlyBtn");
let list_con = document.getElementById("unorder_list");
let removeddisplay=document.createElement("div");
document.body.appendChild(removeddisplay);
favPlyBtn.addEventListener("click", ()=>{
    let list= document.createElement("li");
    list.textContent=input_ply.value;
    list_con.appendChild(list);
    
});

let rem_btn=document.getElementById("remove");

list_con.after(rem_btn);

rem_btn.addEventListener("click", ()=>{
    let rem_list =document.createElement("output");
    
    for(i=0; i<list_con.children.length; i++){
        if(list_con.children[i].textContent.toLowerCase()===input_ply.value){
            rem_list.textContent=input_ply.value;
            removeddisplay.appendChild(rem_list);
           removeddisplay.classList.add("back");

            list_con.children[i].remove();
            break;
        }
    }
})


