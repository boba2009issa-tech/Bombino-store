let cart = document.querySelector("span");
let main = document.getElementById("main");

if (main) {
    main.addEventListener("click", e => {
        if (e.target.classList.contains("add")) {
            cart.textContent = Number(cart.textContent) + 1;
        }
    });
}
let products = {
    macbook:{
        title : "Macbook 2024",
        img : "macbook.jpg",
        desc: `Apple 2024 MacBook Air (13-inch, Apple M3 chip with 8‑core CPU and 8‑core GPU,  8GB Unified Memory, 256GB) - Space Gray`  ,
        name : " Macbook air 2024 ",
    },
    lenovo:{
        title : "Lenovo laptop",
        img : "laptop.jpg",
        desc: "Lenovo LOQ 15IAX9 Gaming Laptop, Intel Core i5 12600HX, 16GB RAM 512GB SSD, RTX 3050 6GB, 15.6 FHD 144Hz  Win11, Grey 2 Years Warranty - 83GS00TYED ",
        name : "Lenovo laptop 2026",
    },
    ps5:{
        title : "Ps5",
        img : "ps5.jpg",
        desc: "Sony Playstation 5 Pro 2TB Digital",
        name : " Ps5 Pro ",
    },
};
let params = new URLSearchParams(window.location.search);
let id = params.get("id");

let product = products[id];

if (product) {
    document.getElementsByTagName("title")[0].textContent = product.title;
    document.getElementsByTagName("img")[0].src = product.img;
    document.getElementsByTagName("h2")[0].textContent = product.name;
    document.getElementsByTagName("p")[0].textContent = product.desc;
}