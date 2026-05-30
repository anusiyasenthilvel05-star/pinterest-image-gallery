const galleryImages = document.querySelectorAll('.gallery-item img');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

const closeBtn = document.getElementById('closeBtn');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const imageCounter = document.getElementById('imageCounter');

let currentIndex = 0;

galleryImages.forEach((image, index) => {

    image.addEventListener('click', () => {

        currentIndex = index;

        updateImage();

        lightbox.style.display = 'flex';

    });

});

function updateImage(){

    lightboxImg.src = galleryImages[currentIndex].src;

    imageCounter.textContent =
        `Image ${currentIndex + 1} of ${galleryImages.length}`;
}

nextBtn.addEventListener('click', () => {

    currentIndex++;

    if(currentIndex >= galleryImages.length){
        currentIndex = 0;
    }

    updateImage();
});

prevBtn.addEventListener('click', () => {

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = galleryImages.length - 1;
    }

    updateImage();
});

closeBtn.addEventListener('click', () => {

    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (event) => {

    if(event.target === lightbox){

        lightbox.style.display = 'none';
    }
});