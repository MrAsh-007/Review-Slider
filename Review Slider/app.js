



let dataArray = [
        {
        name: "Abdullah Hamdani",
        field: "cousin of mamdani",
        review: "Ashas bhai jesa to koi hai hi nhi. Me khud bhai se Tution leta hun. Ap sab bhi liya karo. Big Fan Brooo!!!!"
    },
    {
        name: "Hasan Ashraf",
        field: "web developer",
        review: "Cheeeetaaaaaaaaa! Bolte!. Matlabbb...... Bhai mera sab se Genious Student Hai ye. Ye Jitni Effort karta hai na Me Samajh Sakta HUn Kiun ke Me Khud Wahan se hi Uth ke Aya hun! Bqi Ashas ka to Bohot hi Saeee Seeeen Hai, Boy Market me Aakar TO Machaa hi de ga."
    },
    {
        name: "Kamil Raza",
        field: "web developer",
        review: "Ashas is a committed and enthusiastic student. He has developed a solid understanding of JavaScript, and his HTML and CSS skills are satisfactory. He is now ready to move forward with React, and I believe he will adapt well to more advanced concepts with continued practice."
    },
    {
    name : "Sufiyan Shahid",
    field : "samajh jao",
    review : "Yaar naam to mujhe sahi se nahi pata baqi hey Hello to hai aur mujhe ye bhi nahi pata ke bhai ne Bilal aur Ismail ko chor kar  mera naam kiun dala baqi sahi ab review me to sahi hain bhai acha parhte hain aur parhate bhi acha hain mujhe Abdullah ne recommend kara tha ke Ashas se class lelo to me lene laga hun aur mujhe bhi bohot fayda ho raha bohot maja ariya hai labb e sheereen sa lag riya hai dil garden garden ho riya hai."
    },
    {
        name: "Chat GPT",
        field: "artificial intelligence",
        review: "hnnn meri to katti hoi vi! me kiun karun tareef han mana ke acha banda hai meri mistakes sahi krta hai aur kafi ache se baat karta hai magar me to naraaz hun.... kiun na hun ab ? if somehow he gets into some condition that he have to get some help by me and he prompt me up like 'hey  kiya mujhe bata sakte ho ke css me ek line me maximum words ki limit ki property konsi hai ?' aur me bataa dun aur agey se poochun ke koi aur kaam jese kisi assignment me code help kisi class ko style krdun to SAAAAAAF mana krdeta hai!!!!!! HOW RUDE HE IS!!!"
    }
    

];

let img = document.getElementById("img");
let pName = document.getElementById("name");
let field = document.getElementById("field");
let review = document.getElementById("review");

let view = 0;

function cardDataChangerUp(){
    
    if(view == dataArray.length - 1){
        view = 0;
    }else{
        ++view
    }
    
    pName.innerText = dataArray[view].name;
    field.innerText = dataArray[view].field;
    review.innerText = dataArray[view].review;

}




function cardDataChangerDown(){

    if(view == 0){
        view = dataArray.length - 1;
    }else{
        --view;
    }

    pName.innerText = dataArray[view].name;
    field.innerText = dataArray[view].field;
    review.innerText = dataArray[view].review;


}
