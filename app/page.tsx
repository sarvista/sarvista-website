export default function SarvistaHomepage() {
  const products = [
    "Fermentation Booster Enzyme",
    "Active Dry Yeast",
    "Molasses Storage Enzyme",
    "Condensate Water Recycler Enzyme",
    "Cane Juice / Syrup Fermentation Enzyme",
    "High Temp Bacterial Alpha Amylase",
    "Glucoamylase Liquid Enzyme",
  ];

  // ✅ filename mapping
  const imageMap = {
    "Fermentation Booster Enzyme": "FBE.PNG",
    "Active Dry Yeast": "ADY.PNG",
    "Molasses Storage Enzyme": "MSE.PNG",
    "Condensate Water Recycler Enzyme": "CWR.PNG",
    "Cane Juice / Syrup Fermentation Enzyme": "CSF.PNG",
    "High Temp Bacterial Alpha Amylase": "HTBAA.PNG",
    "Glucoamylase Liquid Enzyme": "GLE.PNG",
  };

  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold tracking-tight">
            Sarvista Overseas Private Limited
          </h1>
          <p className="mt-6 text-lg max-w-3xl leading-8">
            We, at Sarvista Overseas Private Limited, understand the needs and demands of the fermentation industry. So, we have chosen only selective products from the market which can help develop and refine enzyme-and enzymatic solutions that meet and surpass industry benchmarks.
          </p>

          <p className="mt-4 text-base text-slate-600">
            Our fermentation portfolio comprises of diverse applications across multiple sectors. From optimizing alcohol production and enhancing beverage fermentation to fostering waste-water recycling through enzymatic breakdown, our solutions focus on efficiency and environmental responsibility. 
          </p>

          <p className="mt-4 text-base text-slate-600">
            Our Solutions
          </p>

          <p className="mt-4 text-base text-slate-600">
            Starch Conversion - Enzymes are used to convert starch to dextrin to fermentable sugars.
          </p>

          <p className="mt-4 text-base text-slate-600">
            Alcohol Production Yeast - Yeast is crucial for alcoholic fermentation. It converts sugars into alcohol and carbon dioxide in processes like brewing, winemaking, and ethanol/alcohol production.

          </p>

          <p className="mt-4 text-base text-slate-600">
            Microbial Contamination - Enzymes reduce the microbial contamination in the system by its lysing activity which reduces the Volatile Acidity thereby enabling smooth fermentation process.

          </p>

          <p className="mt-4 text-base text-slate-600">
            Condensate Water Treatment - Enzymes can be employed in the recycling of condensate water for use in the process of ethanol.

          </p>

          <p className="mt-4 text-base text-slate-600">
            Defoamer - Surface Tension reducer and Foam controller

          </p>

          <p className="mt-4 text-base text-slate-600">
            We have an array of enzymes that facilitate the breakdown of complex substances into simpler compounds, aiding in the conversion of raw materials into desired products such as biofuels, alcoholic beverages, pharmaceuticals, and organic acids. Enzymes help optimize fermentation by enhancing yields, improving product quality, and reducing process times, making them indispensable tools in biotechnological applications.
          </p>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-10">
          Our Enzyme Product Portfolio
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {products.map((product) => (
            <div
              key={product}
              className="rounded-2xl border p-6 shadow-sm hover:shadow-md transition flex flex-col overflow-hidden"
            >

              {/* ✅ PORTRAIT IMAGE FIX (IMPORTANT) */}
              <div className="w-full h-72 overflow-hidden rounded-xl bg-white flex items-center justify-center">
                <img
                  src={`/images/${imageMap[product as keyof typeof imageMap]}`}
                  alt={product}
                  className="w-full h-full object-contain p-2"
                />
              </div>

              <h3 className="mt-4 text-xl font-semibold">
                {product}
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Information available on request
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-6">About Us</h2>
          <p className="text-lg leading-8 max-w-4xl">
            We are specialized in selective fermentation enzymes and yeast solutions that improve yield,
            reduce contamination, optimize starch conversion, and support sustainable ethanol and beverage production.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-6">Contact</h2>
        <div className="space-y-3 text-lg">
          <p>A2/102, Shubharambh Ph-2, Tikujiniwadi Road</p>
          <p>Thane West-400610, Maharashtra</p>
          <p>Email: support@sarvista.in</p>
          <p>Phone: +91 97694 90586</p>
        </div>
      </section>

    </main>
  );
}