// =====================
// 📦 DATOS GLOBALES
// =====================

// PRODUCTOS - CATÁLOGO
const productos = [
    { id: 1, nombre: "Pulseras Neón", precio: 1000, cat: "emo", img: "https://acdn-us.mitiendanube.com/stores/326/260/products/0-793cf19615cebbedb317072462814477-1024-1024.webp", glow: true },
    { id: 2, nombre: "Cinturón Cadenas mujer ", precio: 8000, cat: "punk", img: "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/0df9c03296311498ef545bc2f478a2c7.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp" },
    { id: 3, nombre: "Polera Negativa", precio: 12000, cat: "emo", img: "https://http2.mlstatic.com/D_NQ_NP_2X_943372-CBT101772481228_122025-T.webp" },
    { id: 4, nombre: "Pantalón punk negro", precio: 18000, cat: "punk", img: "https://m.media-amazon.com/images/I/71II8rGM6JL._AC_UY1000_.jpg" },
    { id: 5, nombre: "Botines Plataforma", precio: 25000, cat: "goth", img: "https://http2.mlstatic.com/D_NQ_NP_828212-CBT72909774504_112023-O-botas-de-plataforma-goticas-demonia-martin-para-mujer-23a.webp" },
    { id: 6, nombre: "Labial Negro", precio: 3500, cat: "emo", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBPDwaYlpBJBIhD-K2PTHnZ9aXn11-CtE0FA_oMSyY5kkIsd1W" },
    { id: 7, nombre: "Collar de Púas", precio: 6000, cat: "goth", img: "https://demaskotas.cl/wp-content/uploads/2021/08/collar-para-perros-puas.jpg" },
    { id: 8, nombre: "Gorra Nike", precio: 15000, cat: "urban", img: "https://http2.mlstatic.com/D_722034-MLA73064112383_112023-O.jpg" },
    { id: 9, nombre: "Gel Caprice", precio: 4500, cat: "emo", img: "https://static.salcobrandonline.cl/spree/products/19037/large_webp/5990511.webp?1641480106" },
    { id: 10, nombre: "Anillo Calavera", precio: 3000, cat: "goth", img: "https://static.wixstatic.com/media/e9f324_12376b6c13d84f92954c79fceb6ceac5~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpgÍ" },
    { id: 11, nombre: "Parche Ramones", precio: 2500, cat: "punk", img: "https://http2.mlstatic.com/D_NQ_NP_883887-MLC69691811049_052023-O.webp" },
    { id: 12, nombre: "Pulsera Cuero", precio: 5000, cat: "goth", img: "https://http2.mlstatic.com/D_NQ_NP_883887-MLC69691811049_052023-O.webp" },

    // ===== HIP HOP =====
    { id: 13, nombre: "Gorra NY Baseball", precio: 12000, cat: "hiphop", img: "https://assets.altaventa.cl/sherpa/179e0e33-2fef-11ee-a06b-3908f802058d.jpg" },
    { id: 14, nombre: "Cadenas Plata 50cm", precio: 25000, cat: "hiphop", img: "https://static.helloice.com/productimages/2023/4/HC40/1772558274571407360.jpeg" },
    { id: 15, nombre: "Polera Oversized Blank", precio: 15000, cat: "hiphop", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7I0LvlYFcfpYeOeynr1LQT08_MFdqeQ5Dnw&s" },
    { id: 16, nombre: "Pantalón Baggy Jeans", precio: 22000, cat: "hiphop", img: "https://media.falabella.com/falabellaCL/883328960_1/w=1200,h=1200,fit=pad" },
    { id: 17, nombre: "Zapatillas Air Force 1", precio: 85000, cat: "hiphop", img: "https://cactustore.cl/wp-content/uploads/2020/08/af1-clasica-e1643943697773.jpg" },
    { id: 18, nombre: "Bufanda Graffiti", precio: 8000, cat: "hiphop", img: "https://www.mtn-chile.com/wp-content/uploads/2020/12/dsc-7449248.jpg" },
    { id: 19, nombre: "Reloj Casio Digital", precio: 18000, cat: "hiphop", img: "https://larelojeria.cl/cdn/shop/products/p-F-91W-1D-1.jpg?v=1693530453&width=640" },
    { id: 20, nombre: "Chaqueta Bomber Negro", precio: 35000, cat: "hiphop", img: "https://m.media-amazon.com/images/I/61NPVZuBTaL._AC_UY1000_.jpg" },
    { id: 21, nombre: "Gorra Snapback", precio: 10000, cat: "hiphop", img: "https://www.mtn-chile.com/wp-content/uploads/2020/12/dsc-7284459.jpg" },
    { id: 22, nombre: "Lentes Oakley Frogskin", precio: 45000, cat: "hiphop", img: "https://image4.cdnsbg.com/1/441/658585_1701145146869.jpg?width=640&height=320" },
    { id: 23, nombre: "Pulsera Cordón Colores", precio: 3000, cat: "hiphop", img: "https://i.etsystatic.com/15175014/r/il/4175d4/6996047896/il_570xN.6996047896_8b1w.jpg" },
    { id: 24, nombre: "Pendientes Aro Grande", precio: 6000, cat: "hiphop", img: "https://m.media-amazon.com/images/I/71ALESkh8nL.jpg" }
];

// Carrito state { id_producto: { producto, cantidad } }
let carrito = {};

// PLAYLIST WINAMP
const playlist = [
    { title: "Chancho en piedra - Lophophora", src: "https://res.cloudinary.com/dj0cbwsvk/video/upload/v1772237292/Chancho_en_piedra_-_Lophophora_nxyt6q.mp3" },
    { title: "Gackt - Vanilla", src: "https://res.cloudinary.com/dj0cbwsvk/video/upload/v1772237293/Gackt_-_Vanilla_njg6em.mp3" },
    { title: "Kudai - Ya Nada Queda", src: "https://res.cloudinary.com/dj0cbwsvk/video/upload/v1772237292/Kudai_-_Ya_Nada_Queda_patmzj.mp3" },
    { title: "Manu Chao - Bongo Bong", src: "https://res.cloudinary.com/dj0cbwsvk/video/upload/v1772237293/Manu_Chao_-_Bongo_Bong_q3duk0.mp3" },
    { title: "Piki - Kawaii Kaiwai", src: "https://res.cloudinary.com/dj0cbwsvk/video/upload/v1772237292/Piki_-_Kawaii_Kaiwai_petrqm.mp3" },
    { title: "Placebo - Pure Morning", src: "https://res.cloudinary.com/dj0cbwsvk/video/upload/v1772237293/Placebo_-_Pure_Morning_a87auy.mp3" },
    { title: "Randy - Soy Una Gargola", src: "https://res.cloudinary.com/dj0cbwsvk/video/upload/v1772237293/Randy_-_Soy_Una_Gargola_mfzgts.mp3" },
    { title: "Tiro de Gracia - Chupacabras", src: "https://res.cloudinary.com/dj0cbwsvk/video/upload/v1772237294/Tiro_de_Gracia_-_Chupacabras_gqefpe.mp3" }
];

let currentTrack = 0;
let isPlaylistMode = true;
