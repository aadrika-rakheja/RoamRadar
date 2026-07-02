let gallery=document.querySelector("#images");

async function getPhoto(name){
    const key="bQpichRXvqlKpvqtHOG8Psz1_cZvBYIjOZipgs4JHyk";
    const url=  `https://api.unsplash.com/search/photos?query=${name}&per_page=6&client_id=${key}`;
    try{
        let response=await fetch(url);
        if(!response.ok){
            throw new error("Photos not found...");
        }
        let data=await response.json();
        console.log(data);
        let i=data.results;
        gallery.innerHTML="";

        i.forEach(img=>{
            let pic=document.createElement("img");
            pic.src=img.urls.small;
            gallery.appendChild(pic);

        });
    }
    catch{
        gallery.innerHTML=`<h3>${error.message}</h3>`;
    }
}
