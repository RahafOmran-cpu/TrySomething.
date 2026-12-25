/* ==================== Activity Details Page ==================== */

function changeImage(imageName) {

    document.getElementById("mainImage").src = imageName;

}


function selectDate(selectedDate) {

    document.getElementById("date1").style.backgroundColor = "#E8E3CD";

    document.getElementById("date2").style.backgroundColor = "#E8E3CD";

    document.getElementById("date3").style.backgroundColor = "#E8E3CD";

    document.getElementById("date4").style.backgroundColor = "#E8E3CD";

    document.getElementById(selectedDate).style.backgroundColor = "#D9A05E";

}


var favorite = 0;

function changeFavorite() {

    if (favorite == 0) {

        document.getElementById("favoriteButton").innerHTML =
        "&#9829; Saved to Favorites";

        document.getElementById("favoriteButton").style.backgroundColor =
        "#213B0D";

        favorite = 1;

    } else {

        document.getElementById("favoriteButton").innerHTML =
        "&#9825; Save to Favorites";

        document.getElementById("favoriteButton").style.backgroundColor =
        "#647536";

        favorite = 0;

    }

}


/* ==================== Explore Activities Page ==================== */

function changeHeart(heartId) {

    var heart = document.getElementById(heartId);

    if (heart.innerHTML == "♡") {

        heart.innerHTML = "♥";

        heart.style.color = "#C77324";

    } else {

        heart.innerHTML = "♡";

        heart.style.color = "#213B0D";

    }

}


function viewMore() {

    var activity7 = document.getElementById("activity7");

    var activity8 = document.getElementById("activity8");

    var button = document.getElementById("moreButton");

    if (activity7.style.display == "none") {

        activity7.style.display = "block";

        activity8.style.display = "block";

        button.innerHTML = "View Less";

    } else {

        activity7.style.display = "none";

        activity8.style.display = "none";

        button.innerHTML = "View More";

    }

}


var indoor = 0;

var outdoor = 0;


function selectIndoor() {

    if (indoor == 0) {

        indoor = 1;

    } else {

        indoor = 0;

    }

}


function selectOutdoor() {

    if (outdoor == 0) {

        outdoor = 1;

    } else {

        outdoor = 0;

    }

}


var results = 0;


function checkActivity(id, activityName, shortName,
                       activityCategory, secondCategory,
                       activityPrice, activityCity, activityType) {

    var category = document.getElementById("category").value;

    var price = document.getElementById("price").value;

    var city = document.getElementById("city").value;

    var search = document.getElementById("searchInput").value;

    var show = 1;


    if (category != "all" &&
        category != activityCategory &&
        category != secondCategory) {

        show = 0;

    }


    if (price != "all" && price != activityPrice) {

        show = 0;

    }


    if (city != "all" && city != activityCity) {

        show = 0;

    }


    if (indoor == 1 && outdoor == 0 &&
        activityType != "indoor") {

        show = 0;

    }


    if (outdoor == 1 && indoor == 0 &&
        activityType != "outdoor") {

        show = 0;

    }


    if (search != "" &&
        search != activityName &&
        search != shortName &&
        search != activityCity) {

        show = 0;

    }


    if (show == 1) {

        document.getElementById(id).style.display = "block";

        results = results + 1;

    } else {

        document.getElementById(id).style.display = "none";

    }

}


function applyFilters() {

    results = 0;

    var category = document.getElementById("category").value;

    var price = document.getElementById("price").value;

    var city = document.getElementById("city").value;

    var search = document.getElementById("searchInput").value;


    if (category == "all" &&
        price == "all" &&
        city == "all" &&
        search == "" &&
        indoor == 0 &&
        outdoor == 0) {

        for (var i = 1; i <= 6; i++) {

            document.getElementById("activity" + i).style.display =
            "block";

        }

        document.getElementById("activity7").style.display = "none";

        document.getElementById("activity8").style.display = "none";

        document.getElementById("moreSection").style.display = "block";

        document.getElementById("moreButton").innerHTML = "View More";

        document.getElementById("noResults").style.display = "none";

        document.getElementById("resultsTitle").innerHTML =
        "Recommended for You";

        document.getElementById("row1").style.display = "block";

        document.getElementById("row2").style.display = "block";

        return;

    }


    document.getElementById("row1").style.display = "none";

    document.getElementById("row2").style.display = "none";


    checkActivity("activity1",
                  "Hiking Adventure",
                  "Hiking",
                  "adventure",
                  "nature",
                  "medium",
                  "Wadi Rum",
                  "outdoor");


    checkActivity("activity2",
                  "Cooking Class",
                  "Cooking",
                  "food",
                  "learning",
                  "medium",
                  "Salt",
                  "indoor");


    checkActivity("activity3",
                  "Wine Tasting Tour",
                  "Wine",
                  "food",
                  "learning",
                  "high",
                  "Mafraq",
                  "outdoor");


    checkActivity("activity4",
                  "Indoor Rock Climbing",
                  "Climbing",
                  "sports",
                  "adventure",
                  "low",
                  "Amman",
                  "indoor");


    checkActivity("activity5",
                  "City Walking Tour",
                  "Walking",
                  "learning",
                  "adventure",
                  "low",
                  "Jerash",
                  "outdoor");


    checkActivity("activity6",
                  "Beach Yoga",
                  "Yoga",
                  "sports",
                  "nature",
                  "medium",
                  "Aqaba",
                  "outdoor");


    checkActivity("activity7",
                  "Horse Riding",
                  "Horse",
                  "sports",
                  "nature",
                  "low",
                  "Amman",
                  "outdoor");


    checkActivity("activity8",
                  "Pottery",
                  "Pottery",
                  "arts",
                  "learning",
                  "low",
                  "Salt",
                  "indoor");


    document.getElementById("moreSection").style.display = "none";

    document.getElementById("resultsTitle").innerHTML =
    "Search Results (" + results + ")";


    if (results == 0) {

        document.getElementById("noResults").style.display = "block";

    } else {

        document.getElementById("noResults").style.display = "none";

    }

}
/* ==================== My Favorites Page ==================== */

var savedCount = 6;

var lastRemoved = "";


function removeFavorite(cardId) {

    document.getElementById(cardId).style.display = "none";

    lastRemoved = cardId;

    savedCount = savedCount - 1;

    updateFavorites();

    document.getElementById("undoSection").style.display = "block";

}


function undoFavorite() {

    if (lastRemoved != "") {

        document.getElementById(lastRemoved).style.display = "block";

        savedCount = savedCount + 1;

        lastRemoved = "";

        document.getElementById("undoSection").style.display = "none";

        updateFavorites();

    }

}


function updateFavorites() {

    if (savedCount == 1) {

        document.getElementById("favoriteCount").innerHTML =
        "1 Saved Activity";

    } else {

        document.getElementById("favoriteCount").innerHTML =
        savedCount + " Saved Activities";

    }


    if (savedCount == 0) {

        document.getElementById("emptyFavorites").style.display =
        "block";

    } else {

        document.getElementById("emptyFavorites").style.display =
        "none";

    }

}
/* ==================== Contact Us Page ==================== */

function sendMessage() {

    var fullname = document.getElementById("fullname").value;

    var email = document.getElementById("email").value;

    var subject = document.getElementById("subject").value;

    var message = document.getElementById("message").value;

    var result = document.getElementById("contactResult");


    if (fullname == "" || email == "" ||
        subject == "" || message == "") {

        result.innerHTML = "Please fill in all required fields.";

        result.style.color = "#C77324";

    } else {

        result.innerHTML =
        "Thank you! Your form is complete. Demo only — no message was sent.";

        result.style.color = "#213B0D";

        document.getElementById("fullname").value = "";

        document.getElementById("email").value = "";

        document.getElementById("subject").value = "";

        document.getElementById("message").value = "";

    }

}
/* ==================== Find Your Experience Page ==================== */

var sports = 0;
var arts = 0;
var adventure = 0;
var nature = 0;
var food = 0;
var learning = 0;


var horse = 0;
var painting = 0;
var cooking = 0;
var reading = 0;
var hiking = 0;
var photography = 0;


var low = 0;
var medium = 0;
var high = 0;


var preferredType = "both";
var preferredCity = "";

var recommendationCount = 0;

var recommendationContent = "";


function changeChoice(choice) {

    if (choice == 0) {

        return 1;

    } else {

        return 0;

    }

}


function chooseType(type) {

    preferredType = type;

}


function matchActivity(city, type, budget, interest, hobby) {

    var totalInterests = sports + arts + adventure +
                         nature + food + learning;

    var totalHobbies = horse + painting + cooking +
                       reading + hiking + photography;

    var totalBudget = low + medium + high;


    if (preferredCity != "" && preferredCity != city) {

        return 0;

    }


    if (preferredType != "both" && preferredType != type) {

        return 0;

    }


    if (totalBudget > 0 && budget == 0) {

        return 0;

    }


    if (totalInterests > 0 && interest == 0) {

        return 0;

    }


    if (totalHobbies > 0 && hobby == 0) {

        return 0;

    }


    return 1;

}


function addRecommendation(activityName, imageName,
                           city, price, description, activityKey) {

    recommendationCount = recommendationCount + 1;

    recommendationContent = recommendationContent +

        '<div class="activity-card">' +

            '<div class="activity-photo" ' +
            'style="background-image: url(images/' +
            imageName + ');"></div>' +

            '<div class="activity-content">' +

                '<h3>' + activityName + '</h3>' +

                '<p class="activity-description">' +
                    description +
                '</p>' +

                '<div class="activity-info">' +

                    '<span class="activity-location">' +
                        city + ', Jordan' +
                    '</span>' +

                    '<span class="activity-price">' +
                        'JOD ' + price +
                    '</span>' +

                    '<div class="clear"></div>' +

                '</div>' +

                '<div class="activity-button">' +

                    '<a href="activity-details.html#' + activityKey + '">View Details</a>' +

                '</div>' +

            '</div>' +

        '</div>';

}


function showRecommendations() {

    preferredCity =
    document.getElementById("preferredLocation").value;

    recommendationCount = 0;

    recommendationContent = "";


    document.getElementById("recommendationResults").style.display =
    "block";


    if (matchActivity("Wadi Rum", "outdoor", medium,
                      adventure + nature,
                      hiking + photography) == 1) {

        addRecommendation(
            "Hiking Adventure",
            "wadi-rum.webp",
            "Wadi Rum",
            25,
            "Explore scenic trails and enjoy nature.",
            "hiking"
        );

    }


    if (matchActivity("Salt", "indoor", medium,
                      food + learning,
                      cooking) == 1) {

        addRecommendation(
            "Cooking Class",
            "cooking-class.webp",
            "Salt",
            40,
            "Learn to cook delicious meals.",
            "cooking"
        );

    }


    if (matchActivity("Mafraq", "outdoor", high,
                      food + learning,
                      photography) == 1) {

        addRecommendation(
            "Wine Tasting Tour",
            "wine-tasting.webp",
            "Mafraq",
            60,
            "Taste local wines at top vineyards.",
            "wine"
        );

    }


    if (matchActivity("Amman", "indoor", low,
                      sports + adventure,
                      0) == 1) {

        addRecommendation(
            "Indoor Rock Climbing",
            "rock-climbing.webp",
            "Amman",
            20,
            "Challenge yourself at the climbing gym.",
            "climbing"
        );

    }


    if (matchActivity("Jerash", "outdoor", low,
                      learning + adventure,
                      reading + photography + hiking) == 1) {

        addRecommendation(
            "City Walking Tour",
            "city-walking.webp",
            "Jerash",
            15,
            "Discover the city's hidden gems.",
            "walking"
        );

    }


    if (matchActivity("Aqaba", "outdoor", medium,
                      sports + nature,
                      0) == 1) {

        addRecommendation(
            "Beach Yoga",
            "beach-yoga.webp",
            "Aqaba",
            35,
            "Relax and rejuvenate by the beach.",
            "yoga"
        );

    }


    if (matchActivity("Amman", "outdoor", low,
                      sports + nature,
                      horse) == 1) {

        addRecommendation(
            "Horse Riding",
            "horse-riding.webp",
            "Amman",
            20,
            "Enjoy a peaceful ride through nature.",
            "horse"
        );

    }


    if (matchActivity("Salt", "indoor", low,
                      arts + learning,
                      painting) == 1) {

        addRecommendation(
            "Pottery",
            "pottery.webp",
            "Salt",
            15,
            "Create your own handmade pottery.",
            "pottery"
        );

    }


    document.getElementById("recommendedActivities").innerHTML =
    recommendationContent;


    if (recommendationCount == 0) {

        document.getElementById("recommendationTitle").innerHTML =
        "";

        document.getElementById("noRecommendations").style.display =
        "block";

    } else {

        document.getElementById("recommendationTitle").innerHTML =
        "Your Recommendations (" + recommendationCount + ")";

        document.getElementById("noRecommendations").style.display =
        "none";

    }

}

/* ==================== Activity Details by Link ==================== */

function showDetails(name, photo, description, type, city, price,
                     about, expectations, audience) {

    document.getElementById("activityName").innerHTML = name;
    document.getElementById("activityDescription").innerHTML = description;
    document.getElementById("activityType").innerHTML = type;
    document.getElementById("activityLocation").innerHTML = city + ", Jordan";
    document.getElementById("activityPrice").innerHTML = "JOD " + price;
    document.getElementById("activityAbout").innerHTML = about;
    document.getElementById("activityExpect").innerHTML = expectations;
    document.getElementById("activityAudience").innerHTML = audience;

    document.getElementById("mainPhoto").innerHTML =
        '<img id="mainImage" src="images/' + photo + '" alt="' + name + '">';

    if (type == "Indoor") {
        document.getElementById("categoryImage").src = "images/indoor.webp";
    }

    document.getElementById("gallery").style.display = "none";
}

function loadActivity() {

    var activity = window.location.hash;

    if (activity == "#cooking") {
        showDetails(
            "Cooking Class",
            "cooking-class.webp",
            "Learn to cook delicious meals.",
            "Indoor",
            "Salt",
            40,
            "In Salt, learn how a Jordanian dish comes together, from preparing fresh ingredients to sharing the finished meal.",
            "<li>Meet the ingredients.</li><li>Practice a cooking technique.</li><li>Taste the finished dish.</li>",
            "<li>Home cooks.</li><li>Food lovers.</li><li>Friends cooking together.</li>"
        );
    } else if (activity == "#wine") {
        showDetails(
            "Wine Tasting Tour",
            "wine-tasting.webp",
            "Taste local wines at top vineyards.",
            "Outdoor",
            "Mafraq",
            60,
            "Walk through the vines in Mafraq and learn how grape varieties and growing conditions shape the wines in a guided tasting.",
            "<li>A vineyard walk.</li><li>An introduction to grape varieties.</li><li>A guided tasting.</li>",
            "<li>Adults of legal drinking age.</li><li>Wine enthusiasts.</li><li>Visitors curious about agriculture.</li>"
        );
    } else if (activity == "#climbing") {
        showDetails(
            "Indoor Rock Climbing",
            "rock-climbing.webp",
            "Challenge yourself at the climbing gym.",
            "Indoor",
            "Amman",
            20,
            "Try a climbing wall in Amman. Explore how small changes in balance and foot placement help you reach the next hold.",
            "<li>An introduction to the climbing gym.</li><li>Practice with handholds and footholds.</li><li>Routes of different difficulty levels.</li>",
            "<li>First-time climbers.</li><li>Sports enthusiasts.</li><li>Friends looking for a challenge.</li>"
        );
    } else if (activity == "#walking") {
        showDetails(
            "City Walking Tour",
            "city-walking.webp",
            "Discover the city's hidden gems.",
            "Outdoor",
            "Jerash",
            15,
            "Walk through Jerash and look for details in the stonework, streets and arches that tell the story of the city.",
            "<li>A walk through historic streets.</li><li>Stories about local landmarks.</li><li>Stops for photographs.</li>",
            "<li>History lovers.</li><li>Photographers.</li><li>Curious walkers.</li>"
        );
    } else if (activity == "#yoga") {
        showDetails(
            "Beach Yoga",
            "beach-yoga.webp",
            "Relax and rejuvenate by the beach.",
            "Outdoor",
            "Aqaba",
            35,
            "Join a yoga session beside the Red Sea in Aqaba. Follow a gentle sequence of stretches and pause to listen to the waves.",
            "<li>A short warm-up.</li><li>Guided movements.</li><li>A quiet finish by the sea.</li>",
            "<li>Yoga beginners.</li><li>Beach lovers.</li><li>Visitors seeking a slower pace.</li>"
        );
    } else if (activity == "#horse") {
        showDetails(
            "Horse Riding",
            "horse-riding.webp",
            "Enjoy a peaceful ride through nature.",
            "Outdoor",
            "Amman",
            20,
            "Meet the horses near Amman and get familiar with the basics of riding before heading out on a countryside trail.",
            "<li>Meet your horse.</li><li>An introduction to riding.</li><li>A countryside ride.</li>",
            "<li>Horse lovers.</li><li>Outdoor enthusiasts.</li><li>New riders.</li>"
        );
    } else if (activity == "#pottery") {
        showDetails(
            "Pottery",
            "pottery.webp",
            "Create your own handmade pottery.",
            "Indoor",
            "Salt",
            15,
            "Work with clay in Salt. Shape a small vessel by hand, smooth its edges and experiment with a pattern of your own.",
            "<li>A pottery demonstration.</li><li>Hands-on clay shaping.</li><li>Time to decorate your piece.</li>",
            "<li>Craft lovers.</li><li>Creative beginners.</li><li>Friends making art together.</li>"
        );
    }
}

if (document.getElementById("activityName")) {
    loadActivity();
}
