import Card from "../../../../components/ui/card";

function CardList() {
  const products = [
    {
      id: 1,
      name: "Challenger SRT Demon 170",
      price: "12000000",
      salePrice: "10950000",
      category: "Limited Edition",
      reviews: "2.1k+ reviews",
      description:
        "Supercharged V8 power with drag-ready performance and bold aero.",
      image:
        "https://bringatrailer.com/wp-content/uploads/2023/11/2023_dodge_challenger-srt-demon-170_demon-2-90179.jpg"
    },
    {
      id: 2,
      name: "Challenger Gloss Crystal White",
      price: "10500000",
      salePrice: "9900000",
      category: "Wrap Edition",
      reviews: "1.4k+ reviews",
      description: "Sleek wrap finish with premium detailing and clean lines.",
      image:
        "https://images.mrshopplus.com/416368003606552/DTB_proProduct/2023-08-23/ravoony_gloss_crystal_white_car_vinyl_wrap_dodge_challenger_wrap_191CB831B951E.jpg?x-oss-process=image/auto-orient,1/resize,m_pad,w_1000,h_1000,color_272727/format,webp"
    },
    {
      id: 3,
      name: "Challenger Performance Pack",
      price: "9800000",
      salePrice: "9200000",
      category: "Track Ready",
      reviews: "980+ reviews",
      description: "Tuned suspension, performance tires, and bold styling.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.f4Qr80nwHz1RG3o8FFHE_wHaD4?pid=Api&P=0&h=220"
    },
    {
      id: 4,
      name: "Challenger Carbon Heritage",
      price: "11250000",
      salePrice: "10100000",
      category: "Collector Series",
      reviews: "1.8k+ reviews",
      description: "Carbon accents with a heritage-inspired performance look.",
      image:
        "https://cdn.shopify.com/s/files/1/0720/8406/2487/files/2_887591f6-7ed4-4f26-a27f-8db69d8f191f_1024x1024.jpg?v=1713000627"
    },
    {
      id: 5,
      name: "Challenger Satin Graphite",
      price: "10750000",
      salePrice: "9850000",
      category: "Wrap Edition",
      reviews: "1.3k+ reviews",
      description: "Matte graphite presence with aggressive street stance.",
      image:
        "https://cdn.shopify.com/s/files/1/0720/8406/2487/files/Dodge_Challenger_Vinyl_Wrap_Ideas_7_1024x1024.jpg?v=1752846988"
    },
    {
      id: 6,
      name: "Challenger Purple Storm",
      price: "11900000",
      salePrice: "10800000",
      category: "Custom Build",
      reviews: "2.6k+ reviews",
      description: "Signature purple finish with custom aero upgrades.",
      image: "http://tampaautowraps.com/wp-content/uploads/Dodge-Challenger-Purple.png"
    },
    {
      id: 7,
      name: "Challenger Track Monster",
      price: "12500000",
      salePrice: "11400000",
      category: "Race Spec",
      reviews: "3.2k+ reviews",
      description: "Widebody kit with track aero and big brake package.",
      image: "https://i.ytimg.com/vi/pkihrWOdf_k/maxresdefault.jpg"
    },
    {
      id: 8,
      name: "Challenger Stealth Wrap",
      price: "10300000",
      salePrice: "9500000",
      category: "Wrap Edition",
      reviews: "890+ reviews",
      description: "Deep stealth wrap with subtle metallic highlights.",
      image:
        "https://cdn.vinylwraptoronto.com/wp-content/uploads/2023/07/Dodge-Challenger-Full-Car-Wrap-After.webp"
    },
    {
      id: 9,
      name: "Challenger Classic Heritage",
      price: "10100000",
      salePrice: "9350000",
      category: "Heritage",
      reviews: "760+ reviews",
      description: "Timeless muscle styling with modern performance tech.",
      image:
        "https://i.pinimg.com/originals/22/4d/6a/224d6a412c494f1ac1c1c621a2e3de81.jpg"
    }
  ];

  return (
    <div className="card-grid">
      {products.map((product) => (
        <Card
          key={product.id}
          image={product.image}
          name={product.name}
          price={product.price}
          salePrice={product.salePrice}
          description={product.description}
          category={product.category}
          reviews={product.reviews}
        />
      ))}
    </div>
  );
}

export default CardList;
