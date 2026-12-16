let log = console.log;

let displaySettings = document.getElementById("display-settings"); 
let footer = document.querySelector("footer");
let tabs = document.getElementsByClassName("tabs");
let ul = document.querySelector("ul");
let main = document.querySelector("main");
let bottom = document.getElementsByClassName("bottom");
let menuNavigaton = document.getElementById("menu-navigaton");
let buttons = document.querySelectorAll("button"); 
let currentButton = "";
let galleyScreen = document.getElementById("gallery");
bottom[0].hidden = true;
let newValues = ["","list colums", "card icons", "cropping", "gallery screen", "two pannels"];
let oldValues = ["reset selection","group description", "select description", "transfer media", "change srce/ dest", "display settings"];
let halfcardPannel = true;
let pannelsOn, cardInfo = false;
galleyScreen.hidden = true;
function changeMode(mode){
    mode = mode.replace(' ', '-')
    if (mode == "two-pannels" || mode == "gallery-screen") {
        log("two-pannels/gallery-screen");
        main.classList = mode;
    } else if (mode == "gallery-screen"){
        galleyScreen.hidden = !galleyScreen.hidden;
    } else if (mode == "list-colums"){
        ul.classList = ""
    }
    else{
        ul.classList = mode;
    }

    if(ul.classList == "card-icons" || ul.classList == "double-icons"){
        log("cards");
        halfcardPannel=!halfcardPannel
        bottom[0].hidden = !bottom[0].hidden;
        if (halfcardPannel){ul.classList = "double-icons"}
        else{
            ul.classList = "card-icons"
        } 
            
    };
};

displaySettings.addEventListener("click", function(){
    //log("settings");
    for (let i = 0; i <= newValues.length - 1; i++) {
        buttons[i].textContent = newValues[i];   
    }

for (let i = 0; i < buttons.length; i++) { 
    //log(buttons[i].textContent);
        currentButton = buttons[i]
    currentButton.addEventListener("click", function(){
        changeMode(newValues[i]);
    })
    }
});
