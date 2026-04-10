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
    "Fermentation Booster Enzyme": "FBE.png",
    "Active Dry Yeast": "ADY.png",
    "Molasses Storage Enzyme": "MSE.png",
    "Condensate Water Recycler Enzyme": "CWR.png",
    "Cane Juice / Syrup Fermentation Enzyme": "CSF.png",
    "High Temp Bacterial Alpha Amylase": "HTBAA.png",
    "Glucoamylase Liquid Enzyme": "GLE.png",
  };

  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* ✅ PROFESSIONAL NAVBAR HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-4">

          {/* LOGO */}
          <img
            src="/logo.png"
            alt="Sarvista Logo"
            className="h-16 w-auto object-contain"
          />

          {/* COMPANY NAME */}
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight">
              Sarvista Overseas Pvt. Ltd.
            </span>
            <span className="text-xs text-slate-500">
              Enzyme & Fermentation Solutions
            </span>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold tracking-tight mt-6">
            Sarvista Overseas Private Limited
          </h1>

          <p className="mt-6 text-lg max-w-3xl leading-8">
            We, at Sarvista Overseas Private Limited, understand the needs and demands of the fermentation industry. So, we have chosen only selective products from the market which can help develop and refine enzyme-and enzymatic solutions that meet and surpass industry benchmarks.
          </p>

          <p className="mt-4 text-base text-slate-600">
            Our fermentation portfolio comprises of diverse applications across multiple sectors...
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