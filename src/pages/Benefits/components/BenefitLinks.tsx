import { Link } from "react-router-dom";

export const benefitPoints = [
  "Import and export layered files",
  "Drive a range of direct digital printing and engraving machinery",
  "Create and export manufacturing ready digital files and eliminate errors caused by interpretation",
  "Manage color overlays and fall-on color mixing with full control to define the resulting color",
  "Layering technology for management of vector objects, including native Adobe® Illustrator® files",
  "Advanced layer design capabilities with management of floating design elements that can be arranged in stacking orders, grouped, and ungrouped",
  "Print results on paper and direct digital fabric printers or export in all standard file formats",
];

const BenefitLinks = () => {
  return (
    <section className="bg-white text-gray-800 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Benefits of using <span className="text-primary">REACH Textile Studio</span>
        </h2>

        <p className="text-center text-lg text-gray-600 max-w-3xl mx-auto mb-12">
          Textile
        </p>


      <div className="space-y-6 max-w-5xl mx-auto">
         {benefitPoints.map((point, index) => (
      <div
          key={index}
          className="flex items-center justify-between bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition"
         >
      <div className="flex items-center gap-4">
        <p className="text-gray-800 font-semibold text-lg md:text-xl">
          {point}
        </p>
      </div>

          {/* <Link
             to={`/benefits/detail/${index + 1}`}
             className="text-primary font-medium hover:underline whitespace-nowrap">
                Read more →
          </Link> */}
         </div>
        ))}
      </div>
      
      </div>
    </section>
  );
};

export default BenefitLinks;
