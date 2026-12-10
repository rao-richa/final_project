document.getElementById("year").textContent = new Date().getFullYear();

const destinationForm = document.getElementById("destination-form");

if (destinationForm) {
    destinationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let destination = document.getElementById("destination").value;

        if (destination.trim() !== "") {
            document.getElementById("destination-list").innerHTML += "<li>" + destination + "</li>";
            document.getElementById("destination").value = "";
        }
    });
}

const activityForm = document.getElementById("activity-form");
if (activityForm) {
    activityForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let activity = document.getElementById("activity").value;

        if (activity.trim() !== "") {
            document.getElementById("activity-list").innerHTML += "<li>" + activity + "</li>";
            document.getElementById("activity").value = "";
        }
    });
}

const storyButtons = document.querySelectorAll("[data-dialog]");
storyButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let storyId = button.getAttribute("data-dialog");
        let story = document.getElementById(storyId);

        if (story) {
            story.showModal();
        }
    });
});
const travelMatchForm = document.getElementById("travel-match-form");
if (travelMatchForm){
    travelMatchForm.addEventListener("submit", function(event){
        event.preventDefault();
        let mood = travelMatchForm.querySelector('input[name="travel-mood"]:checked').value;
        let destinations = {
            beach:{
                name: "Bali",
                image: "images/bali.jpg",
                description: "Your perfect match is Bali! Enjoy beautiful beaches, tropical scenery, and relaxing island experiences."
            },
            food:{
                name: "Thailand",
                image: "images/thailand.jpg",
                description: "Your perfect match is Thailand! Explore delicious street food, floating markets, and local flavors."
            },
            culture:{
                name: "Turkey",
                image: "images/turkey.jpg",
                description: "Your perfect match is Turkey! Discover fascinating history, beautiful architecture, and rich culture."
            },
            adventure:{
                name: "Vietnam",
                image: "images/vietnam.jpg",
                description: "Your perfect match is Vietnam! Explore beautiful landscapes, lively cities, and outdoor adventures."
            }
        };
        document.getElementById("match-title").textContent =
            "Your travel match is " + destinations[mood].name + "!";
        
        document.getElementById("match-image").src = destinations[mood].image;
        document.getElementById("match-image").alt =
        "A view of " + destinations[mood].name;

        document.getElementById("match-description").textContent =
            destinations[mood].description;

        document.getElementById("travel-match-result").hidden = false;
    });
}
