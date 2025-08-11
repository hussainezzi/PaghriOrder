export default function ProductGallery() {
  const turbanImages = [
    {
      src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&h=200",
      alt: "White cotton turban"
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&h=200",
      alt: "Orange decorative turban"
    },
    {
      src: "https://pixabay.com/get/g154e1ef3d03ed51fd2215f26e593c2e56191e88b9665dc47e23d47ae7c1e5bfbcce38aeead26bd788c6494dfc37900a54543b4090cfb92a38e783feb27bd1221_1280.jpg",
      alt: "Blue turban with silver details"
    },
    {
      src: "https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&h=200",
      alt: "Green turban with gold embroidery"
    }
  ];

  const textilePatterns = [
    {
      src: "https://pixabay.com/get/gde3c6e95f113fcb8724a5102eaf5ce06e47f4c1bbd6739234d8da7dac9fbdacd06fbec85aca863cf64a6f67d4603e6bca19f8952553cabeeccc6d8737afe97dc_1280.jpg",
      alt: "Pakistani geometric textile pattern"
    },
    {
      src: "https://pixabay.com/get/g87c2c2cd0a067cfb8276eda783b138614c015a4cab33a2144bd1abeeb6d13e4fd451ab3397688c9bebe81fab81050333d901898d373ac1c04441f25766c5a698_1280.jpg",
      alt: "Pakistani paisley pattern fabric"
    },
    {
      src: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150",
      alt: "Pakistani floral silk fabric"
    },
    {
      src: "https://pixabay.com/get/g59527cdf2abe590a02e20742f624c379a6abbf1e9be4e423059eb9017bd6bd987a74afac5804ff5381f7cda5d9b78c1cf3ccdc8dbdcc47d1bff217ff9b1c6738_1280.jpg",
      alt: "Pakistani gold thread border pattern"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Turban Styles */}
      <div className="bg-gray-100 rounded-xl p-6 pattern-border">
        <h4 className="text-xl font-semibold mb-4 text-pakistan-600">Featured Turban Styles</h4>
        <div className="grid grid-cols-2 gap-4">
          {turbanImages.map((image, index) => (
            <img
              key={index}
              src={image.src}
              alt={image.alt}
              data-testid={`img-turban-style-${index}`}
              className="rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
            />
          ))}
        </div>
      </div>

      {/* Textile Patterns */}
      <div className="bg-cultural-cream rounded-xl p-6">
        <h4 className="text-xl font-semibold mb-4 text-pakistan-600">Premium Fabrics & Patterns</h4>
        <div className="grid grid-cols-2 gap-4">
          {textilePatterns.map((pattern, index) => (
            <img
              key={index}
              src={pattern.src}
              alt={pattern.alt}
              data-testid={`img-textile-pattern-${index}`}
              className="rounded-lg shadow-md"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
