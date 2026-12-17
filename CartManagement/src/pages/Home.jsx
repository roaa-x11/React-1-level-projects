import { useState } from "react";
import ProductList from "../components/ProductList";

const products = [
  {
    id: 1,
    name: "Samsung Galaxy S26 FE Blueberry, 256GB",
    description:
      "Slim IP68 design, ProVisual Engine camera, Galaxy AI My FanCam tracking, and a fast processor for smooth Galaxy performance.",
    price: 901.61,
    image: "https://m.media-amazon.com/images/I/71fEYxs81cL._AC_SX425_.jpg",
    rating: 4.2,
  },
  {
    id: 2,
    name: "Apple iPhone 16 Pro Max Desert Titanium, 256GB",
    description:
      "Grade 5 titanium design, A18 Pro chip, 4K 120 fps Dolby Vision video, and customizable Camera Control button.",
    price: 1450.0,
    image: "https://m.media-amazon.com/images/I/61xJlx-3KDL._AC_SX425_.jpg",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Samsung Galaxy S25 Ultra Titanium Gray, 512GB",
    description:
      "Built-in S Pen, 200MP pro-grade camera, Snapdragon 8 Elite processor, and advanced Galaxy AI productivity tools.",
    price: 1320.5,
    image: "https://m.media-amazon.com/images/I/71Wkk4n9olL._AC_SX425_.jpg",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Xiaomi 14T Pro Titan Black, 512GB",
    description:
      "Leica Summilux optical lens, MediaTek Dimensity 9300+ processor, 144Hz AI display, and 120W HyperCharge.",
    price: 780.0,
    image: "https://m.media-amazon.com/images/I/71K7yrP10jL._AC_SX425_.jpg",
    rating: 4.5,
  },
  {
    id: 5,
    name: "Apple iPhone 15 Black, 128GB",
    description:
      "Dynamic Island, 48MP Main camera with 2x Telephoto, color-infused glass design, and A16 Bionic chip.",
    price: 890.0,
    image: "https://m.media-amazon.com/images/I/71657TiFeHL._AC_SX425_.jpg",
    rating: 4.7,
  },
  {
    id: 6,
    name: "Samsung Galaxy A55 5G Awesome Iceblue, 256GB",
    description:
      "Metal frame with Gorilla Glass Victus+, Nightography camera with OIS, 120Hz Super AMOLED display, and IP67 rating.",
    price: 440.0,
    image:
      "https://m.media-amazon.com/images/I/71MftYo-M2L._AC_UL480_FMwebp_QL65_.jpg",
    rating: 4.4,
  },
  {
    id: 7,
    name: "POCO X6 Pro 5G Yellow, 512GB",
    description:
      "Flagship Dimensity 8300-Ultra processor, 120Hz Flow AMOLED CrystalRes display, and 64MP triple camera with OIS.",
    price: 410.25,
    image:
      "https://m.media-amazon.com/images/I/712V6HEi6uL._AC_UL480_FMwebp_QL65_.jpg",
    rating: 4.6,
  },
  {
    id: 8,
    name: "Redmi Note 13 Pro+ 5G Midnight Black, 512GB",
    description:
      "200MP ultra-high-res OIS camera, 1.5K curved AMOLED screen, IP68 dust and water resistance, and 120W charging.",
    price: 435.0,
    image: "https://m.media-amazon.com/images/I/71tCOhEigtL._AC_SX425_.jpg",
    rating: 4.5,
  },
  {
    id: 9,
    name: "Samsung Galaxy Z Flip6 Silver Shadow, 256GB",
    description:
      "Compact foldable design, FlexWindow with Galaxy AI, 50MP wide camera with FlexCam, and vapor chamber cooling.",
    price: 1050.0,
    image: "https://m.media-amazon.com/images/I/610pghkO81L._AC_SX425_.jpg",
    rating: 4.3,
  }, 
  {
    id: 10,
    name: "Honor 200 Pro Moonlight White, 512GB",
    description:
      "Studio-level portrait camera co-engineered with Harcourt, Snapdragon 8s Gen 3, and 5200mAh silicon-carbon battery.",
    price: 690.0,
    image:
      "https://m.media-amazon.com/images/I/518PrA8x-7L._AC_UL480_FMwebp_QL65_.jpg",
    rating: 4.6,
  },
  {
    id: 11,
    name: "Nothing Phone (2a) Plus Gray, 256GB",
    description:
      "Iconic transparent design with Glyph Interface, 50MP triple camera system, and custom Dimensity 7350 Pro chip.",
    price: 425.0,
    image:
      "https://m.media-amazon.com/images/I/818ld366NXL._AC_UL480_FMwebp_QL65_.jpg",
    rating: 4.4,
  },
  {
    id: 12,
    name: "Apple iPhone 16 Ultramarine, 128GB",
    description:
      "A18 chip built for Apple Intelligence, Camera Control, 48MP Fusion camera, and customizable Action button.",
    price: 1020.0,
    image: "https://m.media-amazon.com/images/I/713SsA7gftL._AC_SX425_.jpg",
    rating: 4.7,
  },
  {
    id: 13,
    name: "Samsung Galaxy A35 5G Awesome Navy, 256GB",
    description:
      "6.6-inch FHD+ Super AMOLED 120Hz screen, 50MP OIS main camera, Knox Vault security, and 5000mAh long-lasting battery.",
    price: 365.0,
    image:
      "https://m.media-amazon.com/images/I/51zUGCvnnpL._AC_UL480_FMwebp_QL65_.jpg",
    rating: 4.3,
  },
  {
    id: 14,
    name: "Realme GT 6 Fluid Silver, 512GB",
    description:
      "6000-nit hyper display, Snapdragon 8s Gen 3, Sony LYT-808 OIS camera, and 120W SUPERVOOC fast charging.",
    price: 640.0,
    image:
      "https://images-eu.ssl-images-amazon.com/images/I/61q0W0Dq9AL._AC_UL165_SR165,165_.jpg",
    rating: 4.5,
  },
  {
    id: 15,
    name: "Huawei Pura 70 Pro Black, 512GB",
    description:
      "Ultra Lighting Pop-out Camera, Super Durable Kunlun Glass, 100W wired and 80W wireless SuperCharge.",
    price: 980.0,
    image:
      "https://m.media-amazon.com/images/I/61rWKAQubJL._AC_UL480_FMwebp_QL65_.jpg",
    rating: 4.4,
  },
  {
    id: 16,
    name: "Samsung Galaxy M35 5G Dark Blue, 128GB",
    description:
      "Massive 6000mAh battery, 120Hz Super AMOLED display, Exynos 1380 processor, and Dolby Atmos stereo speakers.",
    price: 295.0,
    image: "https://m.media-amazon.com/images/I/71vFKBpKakL._AC_SX425_.jpg",
    rating: 4.1,
  },
  {
    id: 17,
    name: "Redmi Note 13 Midnight Black, 256GB",
    description:
      "108MP triple camera, 120Hz FHD+ AMOLED bezel-less display, Snapdragon 685, and 33W fast charging.",
    price: 245.0,
    image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._AC_SX425_.jpg",
    rating: 4.3,
  },
  {
    id: 18,
    name: "TECNO Camon 30 Pro 5G Iceland Basaltic Dark, 512GB",
    description:
      "Sony IMX890 50MP OIS main camera, 50MP eye-tracking autofocus selfie camera, and 144Hz AMOLED screen.",
    price: 460.0,
    image:
      "https://m.media-amazon.com/images/I/41UcApf5CBL._AC_UL480_FMwebp_QL65_.jpg",
    rating: 4.2,
  },
];


const Home = () => {

const [searchTerm,setSearchTerm] = useState("");
const filteredProducts = products.filter((product)=> product.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="container mt-4">
      <h2 className="mb-4 mt-5 text-center">Our Products</h2>
<div className="mb-4">
  <input type="text"
  className="form-control"
  placeholder="search for products..."
  value={searchTerm}
  onChange={(e)=> setSearchTerm(e.target.value)}

  />
</div>
      <ProductList products={filteredProducts} />
    </div>
  );
};
export default Home;
