var tourism_spots = ["Souq_Waqif.jpeg", "Museum_Of_Islamic_Art.jpg", "Katara_Cultural_Village.jpg", "Qatar_National_Museum.jpeg"]
var index = 0
function next_image(){
    index++;
    document.getElementById("tourist").src= tourism_spots[index % tourism_spots.length] 
}

function previous_image(){
    index--;
    document.getElementById("tourist").src = tourism_spots[index % tourism_spots.length] 
}