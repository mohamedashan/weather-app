const apiKey = "";

let map;
let marker;

// Search Weather
document.getElementById("weatherForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let city = document.getElementById("city").value;

    getWeather(city);

});

// Get Weather from API
function getWeather(city) {

    let url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`;

    document.getElementById("message").innerText = "Loading...";

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.error) {
                throw new Error(data.error.message);
            }

            showWeather(data);

        })
        .catch(error => {

            document.getElementById("message").innerText = error.message;

            document.getElementById("weatherResult").classList.add("d-none");

        });

}

// Display Weather
function showWeather(data) {

    document.getElementById("message").innerText = "";

    document.getElementById("weatherResult").classList.remove("d-none");

    document.getElementById("location").innerText =
        data.location.name + ", " + data.location.country;

    document.getElementById("temperature").innerText =
        data.current.temp_c + " °C";

    document.getElementById("condition").innerText =
        data.current.condition.text;

    document.getElementById("weatherIcon").src =
        "https:" + data.current.condition.icon;

    document.getElementById("humidity").innerText =
        data.current.humidity + "%";

    document.getElementById("wind").innerText =
        data.current.wind_kph + " km/h";

    document.getElementById("updated").innerText =
        "Last updated: " + data.current.last_updated;


    
    let latitude = data.location.lat;
    let longitude = data.location.lon;


    if (map == null) {

        map = L.map("map").setView([latitude, longitude], 10);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {

            attribution: '&copy; OpenStreetMap contributors'

        }).addTo(map);

        marker = L.marker([latitude, longitude]).addTo(map);

    } else {

        map.setView([latitude, longitude], 10);

        marker.setLatLng([latitude, longitude]);

    }

    marker.bindPopup(data.location.name).openPopup();

    setTimeout(function() {
        map.invalidateSize();
    }, 100);

}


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

getLocationWeather();