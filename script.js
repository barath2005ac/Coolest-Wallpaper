const categories = [
    "Nature","Forest","Mountain","River","Waterfall",
    "Cars","Sports Cars","Luxury Cars","Bike","City",
    "Animals","Birds","Flowers","Sunset","Beach",
    "Space","Technology","Architecture","Food","Travel",
    "Anime","Superhero","Gaming","Abstract","Sky"
];

const categoriesContainer = document.getElementById("categories");
const gallery = document.getElementById("gallery");
const gallerySection = document.getElementById("gallerySection");
const sectionTitle = document.getElementById("sectionTitle");
const backBtn = document.getElementById("backBtn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const downloadBtn = document.getElementById("downloadBtn");
const closeBtn = document.getElementById("closeBtn");

let currentImageSrc = "";

/* Create Category Cards */
categories.forEach((cat, index) => {

    const card = document.createElement("div");
    card.className = "category-card";

    card.innerHTML = `
        <img src="https://picsum.photos/seed/sample${index}/400/300">
        <h3>${cat}</h3>
    `;

    card.addEventListener("click", () => openCategory(cat, index));
    categoriesContainer.appendChild(card);
});

/* Open Category */
function openCategory(category, index){
    categoriesContainer.style.display = "none";
    gallerySection.classList.remove("hidden");
    sectionTitle.innerText = category;
    gallery.innerHTML = "";

    for(let i=1;i<=150;i++){
        const img = document.createElement("img");

        img.src = `https://picsum.photos/seed/${category}${i}/600/400`;

        gallery.appendChild(img);

        img.addEventListener("click", () => {
            lightbox.style.display="flex";
            lightboxImg.src=img.src;
            currentImageSrc=img.src;
        });
    }
}

/* Back */
backBtn.addEventListener("click",()=>{
    gallerySection.classList.add("hidden");
    categoriesContainer.style.display="grid";
});

/* Lightbox Close */
closeBtn.addEventListener("click",()=>lightbox.style.display="none");

lightbox.addEventListener("click",(e)=>{
    if(e.target!==lightboxImg) lightbox.style.display="none";
});

/* Download */
downloadBtn.addEventListener("click",()=>{
    const link=document.createElement("a");
    link.href=currentImageSrc;
    link.download="image.jpg";
    link.click();
});
