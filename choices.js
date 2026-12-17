var coven = "plant coven";
var plantLevel = document.getElementById("plants").value;
var slimeLevel = document.getElementById("slimeyness").value;
var armLevel = document.getElementById("armStrength").value;
var score = plantLevel * slimeLevel * armLevel;




function setScore() {
    //max arms
    if (score == 15000) {
        coven = "Emperor's coven";

        //all three max
    }
    else if (score == 1500) {
        coven = "Abomonation coven";

        
        //max slime, max arm, mid plants
    }
    else if (score == 150) {
        coven = "Potions coven";

        
        //max slime, min plants, max arm
    }
    else if (score == 1200) {
        coven = "Slime coven";

        //I give up
    }
    else if (score == 120) {
        coven = "Failure coven";

        
    }
    else if (score == 12) {
        coven = "Plant coven";

       
    }
    else if (score == 551100) {
        coven = "Plants or Abomonation coven";

        
    }
    //help
    else if (score == 55110) {
        coven = "Construction coven";

        
    }
    else if (score == 5511) {
        coven = "Construction coven";

       
    }
    //mid arms
    else if (score == 390000) {
        coven = "Beastkeeping coven";

        
    }
    else if (score == 39000) {
        coven = "Noodle coven";

        
    }
    else if (score == 3900) {
        coven = "Noodle coven";

       
    }
    else if (score == 31200) {
        coven = "Noodle coven";


    }
    else if (score == 3120) {
        coven = "Bard coven";


    }
    else if (score == 312) {
        coven = "Noodle coven";


    }
    else if (score == 14328600) {
        coven = "Noodle coven";


    }
    //please
    else if (score == 1432860) {
        coven = "Noodle coven";


    }
    else if (score == 143286) {
        coven = "Noodle coven";


    }
    //bad with arms
    else if (score == 620000) {
        coven = "Plants or Abomonation coven";


    }
    else if (score == 62000) {
        coven = "Abomonation coven";

        //break;
    }
    else if (score == 6200) {
        coven = "Abomonation coven";

       // break;
    }
    else if (score == 49600) {
        coven = "Plants coven";

        //break;
    }
    else if (score == 4960) {
        coven = "Healing coven";

       // break;
    }
    else if (score == 496) {
        coven = "Beastkeeping coven";

       // break;
    }
    else if (score == 22778800) {
        coven = "Plant coven";

//break;
    }
    //theres too many
    else if (score == 2277880) {
        coven = "Healing coven";

        //break;
    }
    else if (score == 227788) {
        coven = "Failure coven";

        //break;
    }
    // man #### #### # #### #### #### ###### ### ### #### ### # ## #### ## ######
    else {
        coven = "Coven of the unworthy";
        
       // break;
    }

}
function displayCoven() {
    
    setScore();
    document.getElementById("decisionResult").textContent = "You have been assigned to the " + coven + ".";
    console.log("pretty sure this is blatant copyright infringement, but I don't care");
}
function refreshPage() {
    window.location.reload();
}