


// Search Weather
document.getElementById("weatherForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let city = document.getElementById("city").value;

    getWeather(city);

});

// Get Current Location
function getLocationWeather() {

    if (navigator.geolocation) {

        document.getElementById("message").innerText =
            "Getting your location...";

        navigator.geolocation.getCurrentPosition(

            function(position) {

                let latitude = position.coords.latitude;

                let longitude = position.coords.longitude;

                let location = latitude + "," + longitude;

                getWeather(location);

            },

            function() {

                document.getElementById("message").innerText =
                    "Unable to get location. Please allow location access.";

            }

        );

    } else {

        document.getElementById("message").innerText =
            "Your browser does not support location.";

    }

}
