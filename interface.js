let log = console.log;

let displaySettings = document.getElementById("display-settings"); 
log(displaySettings);
let footer = document.querySelector("footer");
let tabs = document.getElementsByClassName("tabs");
let ul = document.querySelector("ul");
let main = document.querySelector("main");
let bottom = document.getElementsByClassName("bottom");
let menuNavigaton = document.getElementById("menu-navigaton");
let buttons = document.querySelectorAll("button"); 
let currentButton = "";

let newValues = ["","list colums", "card icons", "cropping", "gallery screen", "two pannels"];
let oldValues = ["reset selection","group description", "select description", "transfer media", "change srce/ dest", "display settings"];
let halfcardPannel = true;
let pannelsOn, cardInfo = false;

function changeMode(mode){
    mode = mode.replace(' ', '-')
    if (mode == "two-pannels" || mode == "gallery-screen") {
        log("two-pannels/gallery-screen");
        main.classList = mode;
    } else if (mode == "list-colums"){
        ul.classList = ""
    }
    else{
        ul.classList = mode;
    }

    if(main.classList == "card-icons" || main.classList == "double-icons"){
        halfcardPannel=!halfcardPannel
        if(halfcardPannel){ul.classList = "double-icons"}
        else{
            ul.classList = "card-icons"
        };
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
