import aria from "../assets/aria.jpg";
import joeCalata from "../assets/joe-calata-aeaF5rWN0Zo-unsplash.jpg";
import noahLku from "../assets/noah-smith-LkuH3Txi_gs-unsplash.jpg";
import noahR4x from "../assets/noah-smith-R4xOiCIeOUs-unsplash.jpg";
import zuriel from "../assets/zuriel-forcades-zf-j-r-pcIkAIMKu-A-unsplash.jpg";
import gabriel from "../assets/gabriel-rojas-XLUfmu50K3w-unsplash.jpg";
import ayruHill from "../assets/ayrus-hill-FkNIKhdnnjQ-unsplash.jpg";
import collabMedia from "../assets/collab-media-dYgEvR2gdgk-unsplash.jpg";

export interface ProductData {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
}

export const featuredProducts: ProductData[] = [
  {
    id: "aria",
    title: "AirStride Runner",
    description: "Lightweight performance shoes with breathable comfort for everyday wear.",
    price: "$129.99",
    image: aria,
  },
  {
    id: "joe",
    title: "StreetFlex Trainer",
    description: "Modern street-ready sneakers with responsive cushioning and style.",
    price: "$114.99",
    image: joeCalata,
  },
  {
    id: "noah-lku",
    title: "CloudWalk Slip-ons",
    description: "Easy on/off design with soft support for casual all-day comfort.",
    price: "$99.99",
    image: noahLku,
  },
  {
    id: "noah-r4x",
    title: "Trailblaze Hikers",
    description: "Durable hiking shoes built for rugged terrain and outdoor adventure.",
    price: "$139.99",
    image: noahR4x,
  },
  {
    id: "zuriel",
    title: "Velocity Sneakers",
    description: "High-energy sneakers engineered for speed, support, and bold looks.",
    price: "$149.99",
    image: zuriel,
  },
];

export const recommendedProducts: ProductData[] = [
  {
    id: "aria",
    title: "AirStride Runner",
    description: "Responsive sneakers built for all-day comfort and easy movement.",
    price: "$119.99",
    image: aria,
  },
  {
    id: "joe",
    title: "StreetFlex Trainer",
    description: "A lightweight trainer with modern styling and breathable design.",
    price: "$109.99",
    image: joeCalata,
  },
  {
    id: "noah-lku",
    title: "CloudWalk Slip-ons",
    description: "Casual slip-on shoes with soft cushioning and flexible support.",
    price: "$99.99",
    image: noahLku,
  },
  {
    id: "noah-r4x",
    title: "Trailblaze Hikers",
    description: "Durable outdoor shoes made for long walks in the city or nature.",
    price: "$139.99",
    image: noahR4x,
  },
  {
    id: "zuriel",
    title: "Velocity Sneakers",
    description: "Bold performance sneakers for fast-paced days and active styles.",
    price: "$149.99",
    image: zuriel,
  },
  {
    id: "gabriel",
    title: "Retro Court Classics",
    description: "Timeless court shoes with premium comfort and refined details.",
    price: "$129.99",
    image: gabriel,
  },
  {
    id: "ayrus",
    title: "Urban Glide",
    description: "Everyday sneakers with a sleek silhouette and soft support.",
    price: "$104.99",
    image: ayruHill,
  },
  {
    id: "collab",
    title: "Studio Runners",
    description: "Studio-inspired shoes made for comfort and modern style.",
    price: "$134.99",
    image: collabMedia,
  },
];

export const shopItems: ProductData[] = [
  ...featuredProducts,
  ...recommendedProducts.filter(
    (product) => !featuredProducts.some((featured) => featured.id === product.id)
  ),
];

export const allProducts: ProductData[] = [
  ...featuredProducts,
  ...recommendedProducts.filter(
    (product) => !featuredProducts.some((featured) => featured.id === product.id)
  ),
];
