//const key="0a0114a225d44d478e40c5f118d06a30";--NewsApi

async function getNews(code,countryName)
{
let news=document.querySelector("#news");
news.innerHTML="";
document.querySelector("#local").style.display="block";
const key="6f433f7bb64c3d07fc4c78c98bf28503";
// let url=`https://gnews.io/api/v4/top-headlines?country=${code.toLowerCase()}&max=5&lang=en&token=${key}`;
let url = `https://gnews.io/api/v4/search?q=${countryName}&country=${code.toLowerCase()}&lang=en&max=6&token=${key}`;

let response=await fetch(url);
if(!response.ok)
    throw new Error("Unable to fetch news...");
let data=await response.json();
console.log(data);
let res=data.articles;
res.forEach(n=>{
    let a=document.createElement("a");
    let img=document.createElement("img");
    img.src=n.image;
     a.href=n.url;
    console.log(n);
    let p=document.createElement("p");
    p.innerText=n.content;
    a.appendChild(img);
    a.appendChild(p);
    
    news.appendChild(a);
})

}