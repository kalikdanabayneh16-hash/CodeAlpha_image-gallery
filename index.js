const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");

let currentIndex = 0;


images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        openLightbox();
    });
});

function openLightbox(){
    lightbox.style.display = "flex";
    updateLightbox();
}


function closeLightbox(){
    lightbox.style.display = "none";
}

function updateLightbox(){
    lightboxImg.src = images[currentIndex].src;
    caption.textContent = images[currentIndex].alt;
}


function changeImage(step){
    currentIndex += step;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    updateLightbox();
}


function filterImages(category, event){

    images.forEach(img => {
        if(category === "all" || img.classList.contains(category)){
            img.style.display = "block";
        }else{
            img.style.display = "none";
        }
    });

    document.querySelectorAll(".filters button")
    .forEach(btn => btn.classList.remove("active"));

    event.target.classList.add("active");
}

lightbox.addEventListener("click", (e) => {
    if(e.target === lightbox){
        closeLightbox();
    }
});