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
