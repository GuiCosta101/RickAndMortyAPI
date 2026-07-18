const container = document.getElementById("container")

fetch("https://rickandmortyapi.com/api/character")
    .then(res => res.json())
    .then(data => {
        console.log(data.results[0])  
        console.log(data.results[0].image)
        console.log(data.results[0].name)
        console.log(data.results[0].species)
        console.log(data.results[0].status)
        console.log(data.results[0].origin.name)

        data.results.forEach(elemento => {
            const card = document.createElement("div")
            card.className = "card"
            card.innerHTML = `
                <div class="card-image">
                    <img src="${elemento.image}">
                </div>
                <h3>${elemento.name}</h3>
                <div class="details-container">
                    <div class="details-personagens">
                        <img src="./src/assets/images/iconAlien.svg" alt="icone especie">
                        <span>${elemento.species}</span>
                    </div>
                    <div class="details-personagens">
                        <img src="./src/assets/images/mingcute_heartbeat-line.svg" alt="icone status">
                        <span>${elemento.status}</span>
                    </div>
                    <div class="details-personagens">
                        <img src="./src/assets/images/iconPlanet.svg" alt="icone planeta">
                        <span>${elemento.origin.name}</span>
                    </div>
                </div>
            `
        container.appendChild(card)
        })
    })