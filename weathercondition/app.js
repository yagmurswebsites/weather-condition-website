const apiKey = "333086300902701fa3369e728cebd762";
const apiBase = "https://api.openweathermap.org/data/2.5/";

const aramaButonu = document.getElementById("search-btn");
const sehirGirdisi = document.getElementById("city-input");

async function havaDurumunuGetir(sehir) {
    try {
        const response = await fetch(`${apiBase}weather?q=${sehir}&units=metric&lang=tr&appid=${apiKey}`);

        if (!response.ok) throw new Error("Şehir bulunamadı!");

        const veri = await response.json();


        document.getElementById("city-name").innerText = `${veri.name}, ${veri.sys.country}`;
        document.getElementById("temp").innerText = `${Math.round(veri.main.temp)}°C`;
        document.getElementById("humidity").innerText = `%${veri.main.humidity}`;
        document.getElementById("wind").innerText = `${veri.wind.speed} km/h`;
        document.getElementById("description").innerText = veri.weather[0].description.toUpperCase();
        document.getElementById("w-icon").src = `https://openweathermap.org/img/wn/${veri.weather[0].icon}@4x.png`;


        const body = document.body;
        const mainDurum = veri.weather[0].main.toLowerCase();
        const detayDurum = veri.weather[0].description.toLowerCase();


        console.log("API main:", veri.weather[0].main, "| description:", veri.weather[0].description);

        body.className = "";

        if (mainDurum.includes("rain") || mainDurum.includes("drizzle") || mainDurum.includes("thunderstorm")) {
            body.classList.add("rainy");
        } else if (mainDurum.includes("snow")) {
            body.classList.add("snowy");
        } else if (mainDurum.includes("cloud") || mainDurum.includes("mist") || mainDurum.includes("haze") || mainDurum.includes("fog") || detayDurum.includes("bulut") || detayDurum.includes("kapalı") || detayDurum.includes("parçalı")) {
            body.classList.add("cloudy");
        } else if (mainDurum.includes("clear")) {
            body.classList.add("sunny");
        }

    } catch (hata) {
        document.getElementById("city-name").innerText = "Hata!";
        document.getElementById("description").innerText = "Lütfen şehir ismini kontrol edin.";
        console.error(hata.message);
    }
}


aramaButonu.addEventListener("click", () => {
    if (sehirGirdisi.value.trim()) havaDurumunuGetir(sehirGirdisi.value.trim());
});

sehirGirdisi.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && sehirGirdisi.value.trim()) {
        havaDurumunuGetir(sehirGirdisi.value.trim());
    }
});