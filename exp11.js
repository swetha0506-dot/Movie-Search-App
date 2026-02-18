async function searchMovie(){
    const movieName = document.getElementById("movieInput").value;
    const resultDiv = document.getElementById("movieResult");

    if(movieName === ""){
        alert("Please enter movie name");
        return;
    }

    try{
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${movieName}`);
        const data = await response.json();

        resultDiv.innerHTML = "";

        if(data.length === 0){
            resultDiv.innerHTML = "<p>No results found</p>";
            return;
        }

        data.forEach(item => {
            const show = item.show;

            resultDiv.innerHTML += `
                <div class="movie-card">
                    <img src="${show.image ? show.image.medium : ''}">
                    <h3>${show.name}</h3>
                    <p><strong>Rating:</strong> ${show.rating.average || "N/A"}</p>
                    <p>${show.summary ? show.summary.substring(0,100) + "..." : "No description"}</p>
                </div>
            `;
        });

    } catch(error){
        resultDiv.innerHTML = "<p>Error fetching data</p>";
    }
}