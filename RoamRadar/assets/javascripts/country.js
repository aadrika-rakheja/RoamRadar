
let search=document.getElementById("search-button");
const details = document.getElementById("details");
let output=document.getElementById("output");

//async- works out other function while this function gets executed
// await- waits for the function to get executed
async function getCountryData(query){
    details.style.display = "none";
    document.querySelector("#local").style.display="none";
    output.innerHTML = `<p>Searching for "${query}"...</p>`;
    let url= `https://restcountries.com/v3.1/name/${query}?fullText=true`;
    // fullText=true---checks full name of country like wen 
    // searching for India it will not show Indiana(UK)

    try{
        let response= await fetch (url);
        if(!response.ok)
        {       
            throw new Error("<h3>Country not found<h3>");
        }
        let data= await response.json();
        console.log(data);

         output.innerHTML = "";
        let n=document.querySelector("#country-name");
        n.innerText= data[0].name.common;

        let code=data[0].cca2;
        getNews(code,query);



        let fact=document.querySelector("#fact");
        fact.innerHTML=`<p>Here are some quick facts about ${data[0].name.common}:</p>
        <ul>
        <li>Official Name: ${data[0].name.official}</li>
        <li>Native Name: ${Object.values(data[0].name.nativeName)[0].common}</li>
        <li>Language(s): ${Object.values(data[0].languages).join(', ')}</li>
        `;

        let result=document.getElementById("result");
        result.innerHTML=`
        <ul>
        <li>Capital: ${data[0].capital[0]}</li>
        <li>Continents: ${data[0].continents[0]}</li>
        <li>Region: ${data[0].region}</li>
        <li>Population: ${data[0].population}</li>
        <li>Area: ${data[0].area} km²</li>
        <li>Currencies: ${Object.values(data[0].currencies).map(currency => currency.name).join(', ')}</li>
        </ul>
        `;
        
        let coa= document.querySelector("#coa");
        coa.src= data[0].coatOfArms.png;
        let flagImg = document.querySelector("#flag");
        flagImg.src = data[0].flags.png;

        let map= document.querySelector("#map");
        let lat = data[0].latlng[0];
        let lng = data[0].latlng[1];
        map.src= `https://www.openstreetmap.org/export/embed.html?bbox=${lng-7},${lat-7},${lng+7},${lat+7}&layer=mapnik`;

       details.style.display = "flex";
       

    }
    catch(error){
       output.innerHTML=`<h3 style="color:#b00020;">${error.message}</h3>`;
    }
}



search.addEventListener("click",()=>{ 
    let news=document.querySelector("#news");
news.innerHTML="";
    const name = document.querySelector("#place").value.trim();
    if (!name) {
       output.innerHTML = `Please enter a country name.`;
        return;
    }
    getCountryData(name);
    getPhoto(name);
});





