const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdownContent = document.querySelector(".dropdown-content");

dropdownBtn.addEventListener("click", () => {
  dropdownContent.style.display =
    dropdownContent.style.display === "flex" ? "none" : "flex";
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown")) {
    dropdownContent.style.display = "none";
  }
});

const scrollTopBtn = document.getElementById("scrollTopBtn");


window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});


scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


  const images = [
    "image/image/slide1.jpg",
    "image/image/slide2.jpg",
    "image/image/slide3.jpg"
  ];

  let index = 0;
  const slide = document.getElementById("slideshow1");

  setInterval(() => {
    slide.style.opacity = 0;
    setTimeout(() => {
      index = (index + 1) % images.length;
      slide.src = images[index];
      slide.style.opacity = 1;
    }, 500); 
  }, 3000);


  const images2 = [
    "image/slideshow2/slide1.jpg",
    "image/slideshow2/slide2.jpg",
    "image/slideshow2/slide3.jpg"
  ];

  let index2 = 0;
  const slide2 = document.getElementById("slideshow2");

  setInterval(() => {
    slide2.style.opacity = 0;
    setTimeout(() => {
      index = (index + 1) % images2.length;
      slide2.src = images2[index];
      slide2.style.opacity = 1;
    }, 500); 
  }, 3000);


const images3 = [
    "image/slideshow3/slide1.jpg",
    "image/slideshow3/slide2.jpg",
    "image/slideshow3/slide3.jpg"
  ];

  let index3 = 0;
  const slide3 = document.getElementById("slideshow3");

  setInterval(() => {
    slide3.style.opacity = 0;
    setTimeout(() => {
      index = (index + 1) % images3.length;
      slide3.src = images3[index];
      slide3.style.opacity = 1;
    }, 500); 
  }, 3000);
  


const images4 = [
    "image/slideshow4/slide1.jpg",
    "image/slideshow4/slide2.jpg",
    "image/slideshow4/slide3.jpg"
  ];

  let index4 = 0;
  const slide4 = document.getElementById("slideshow4");

  setInterval(() => {
    slide4.style.opacity = 0;
    setTimeout(() => {
      index = (index + 1) % images4.length;
      slide4.src = images4[index];
      slide4.style.opacity = 1;
    }, 500); 
  }, 3000); 