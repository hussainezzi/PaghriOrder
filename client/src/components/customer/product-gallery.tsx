import whitePagriImage from '@assets/IMG_20250505_210321_1754937311928.jpg';
import redPagriCapImage from '@assets/IMG_20250429_212718_1754937312030.jpg';
import pagriCollectionImage from '@assets/IMG_20250429_212714_1754937312069.jpg';
import greenPagriImage from '@assets/IMG-20250420-WA0010_1754937312107.jpg';
import greenPagriPattern1 from '@assets/IMG-20250420-WA0012_1754937312139.jpg';
import greenPagriPattern2 from '@assets/IMG-20250420-WA0013_1754937312174.jpg';
import greenPagriPattern3 from '@assets/IMG-20250420-WA0014_1754937312224.jpg';
import greenPagriPattern4 from '@assets/IMG-20250420-WA0015_1754937312272.jpg';

export default function ProductGallery() {
  const turbanImages = [
    {
      src: whitePagriImage,
      alt: "White cotton pagri with traditional styling"
    },
    {
      src: redPagriCapImage,
      alt: "Red and green embroidered pagri cap"
    },
    {
      src: pagriCollectionImage,
      alt: "Collection of colorful pagri caps with white wrapping"
    },
    {
      src: greenPagriImage,
      alt: "Green pagri with gold embroidery on Islamic pattern background"
    }
  ];

  const textilePatterns = [
    {
      src: greenPagriPattern1,
      alt: "Green pagri cap with intricate gold embroidery pattern"
    },
    {
      src: greenPagriPattern2,
      alt: "Traditional green pagri with detailed gold threadwork"
    },
    {
      src: greenPagriPattern3,
      alt: "Premium green pagri cap with circular gold embroidery"
    },
    {
      src: greenPagriPattern4,
      alt: "Handcrafted green pagri with traditional Pakistani patterns"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Turban Styles */}
      <div className="bg-gray-100 rounded-xl p-6 pattern-border">
        <h4 className="text-xl font-semibold mb-4 text-pakistan-600">Featured Pagri Styles</h4>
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
        <h4 className="text-xl font-semibold mb-4 text-pakistan-600">Premium Pagri Caps & Embroidery</h4>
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
