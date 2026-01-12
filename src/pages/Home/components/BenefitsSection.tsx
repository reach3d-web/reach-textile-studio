import { Clock, Users, TrendingUp, Star } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Seamless File Import & Export",
      description: "Import and export layered design files, including native Adobe® Illustrator® formats, and generate manufacturing-ready digital outputs."
    },
    {
      icon: Users,
      title: "Advanced Layer & Color Management",
      description: "Manage layers, vector objects, color overlays, and fall-on color mixing with full control to define precise resulting colors."
    },
    {
      icon: TrendingUp,
      title: "Manufacturing & Machine Integration",
      description: "Drive a wide range of digital printing and engraving machinery, eliminate interpretation errors, and ensure production accuracy."
    },
    {
      icon: Star,
      title: "Design to Print Workflow",
      description: "Create, manage, and print designs on paper and direct digital fabric printers, or export in all standard file formats for seamless production."
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary">
          Benefits of REACH Textile Studio
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Textile
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;