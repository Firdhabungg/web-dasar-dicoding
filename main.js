document.addEventListener('DOMContentLoaded', () => {
    let images = document.querySelectorAll('.imageCarousel');
    let currentIndex = 0;
    let autoSlideInterval;

    function imageView(index) {
        images.forEach((image, i) => {
            image.style.transform = `translateX(${100 * (i - index)}%)`;
        });
    }

    function handleMove(params) {
        if (params === 'left') {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
        } else if (params === 'right') {
            currentIndex = (currentIndex + 1) % images.length;
        }
        imageView(currentIndex);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            // auto pindah ke kanan
            handleMove('right');
        }, 3000);
    }
    // fungsi untuk memberhentikan auto slide
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    // Event tombol manual
    document.getElementById('left').addEventListener('click', () => {
        handleMove('left');
        stopAutoSlide();
        startAutoSlide();
    });
    document.getElementById('right').addEventListener('click', () => {
        handleMove('right');
        stopAutoSlide();
        startAutoSlide();
    });

    // tampil gambar pertama
    imageView(currentIndex);

    // mulai auto slide
    startAutoSlide();
});