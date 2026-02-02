var allData = {};

var xhr = new XMLHttpRequest();

var url = './travel_recommendation_api.json';

xhr.open('GET', url, true);

xhr.responseType = 'json';

xhr.onload = function() {
    allData = xhr.response;
};

xhr.send();

function searchDestination() {
    var searchInput = document.getElementById('destination').value.toLowerCase().trim();
    if (!searchInput) {
        alert('Please enter a destination or keyword to search.');
        return;
    }

    var countryResults = [];
    var templeResults = [];
    var beachResults = [];

    if (searchInput === 'temples') {
        templeResults = allData.temples || [];
    } else if (searchInput === 'countries') {
        if (allData.countries) {
            allData.countries.forEach(function(country) {
                country.cities.forEach(function(city) {
                    countryResults.push(city);
                });
            });
        }
    } else if (searchInput === 'beaches') {
        beachResults = allData.beaches || [];
    } else{

    if(allData.countries) {
        allData.countries.forEach(function(country) {
            if (country.name.toLowerCase().includes(searchInput)) {
                country.cities.forEach(function(city) {
                countryResults.push(city);
                });
    } else {
        country.cities.forEach(function(city) {
            if(city.name.toLowerCase().includes(searchInput) ||
             city.description.toLowerCase().includes(searchInput)) {
                countryResults.push(city);
            }
        });
    }
});
    }

    if(allData.temples) {
        allData.temples.forEach(function(temple) {
            if(temple.name.toLowerCase().includes(searchInput) || temple.description.toLowerCase().includes(searchInput)) {
                templeResults.push(temple);
            }
        });
    }
    if(allData.beaches) {
        allData.beaches.forEach(function(beach) {
            if(beach.name.toLowerCase().includes(searchInput) || beach.description.toLowerCase().includes(searchInput)) {
                beachResults.push(beach);
            }
        });
    }
}
    displayResults(countryResults, templeResults, beachResults, searchInput);
}

function displayResults(countries, temples, beaches, searchInput) {
    var countryDiv =document.getElementById('country');
    var totalResults = countries.length + temples.length + beaches.length;

    if(totalResults === 0) {
        countryDiv.innerHTML = '<p>No results found for "' + searchInput + '". Please try another search term.</p>';
        return;
    }

    var resultHTML = '<h2>Search Results for "' + searchInput + '"</h2>';

    if(countries.length > 0) {
        resultHTML += '<h3>Countries/Cities:</h3>';
        countries.forEach(function(city) {
            resultHTML += '<div class="result-card">';
            resultHTML += '<h4>' + city.name + '</h4>';
            resultHTML += '<img src="' + city.imageUrl + '" alt="' + city.name + '">';
            resultHTML += '<p>' + city.description + '</p>';
            resultHTML += '</div>';
        });
    }

    if(temples.length > 0) {
        resultHTML += '<h3>Temples:</h3>';
        temples.forEach(function(temple) {
            resultHTML += '<div class="result-card">';
            resultHTML += '<h4>' + temple.name + '</h4>';
            resultHTML += '<img src="' + temple.imageUrl + '" alt="' + temple.name + '">';
            resultHTML += '<p>' + temple.description + '</p>';
            resultHTML += '</div>';
        });
    }

    if(beaches.length > 0) {
        resultHTML = '<h3>Beaches:</h3>';
        beaches.forEach(function(beach) {
            resultHTML += '<div class="result-card">';
            resultHTML += '<h4>' + beach.name + '</h4>';
            resultHTML += '<img src="' + beach.imageUrl + '" alt="' + beach.name + '">';
            resultHTML += '<p>' + beach.description + '</p>';
            resultHTML += '</div>';
        });
    }

    countryDiv.innerHTML = resultHTML;
}

function clearSearch() {
    document.getElementById('destination').value = '';
    document.getElementById('country').innerHTML = '';
}

document.getElementById('btnSearch').addEventListener('click', searchDestination);
document.getElementById('clearSearch').addEventListener('click', clearSearch);
document.getElementById('destination').addEventListener('keypress', function(event) {
    if(event.key === 'Enter') {
        searchDestination();
    }
});