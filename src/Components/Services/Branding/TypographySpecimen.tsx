"use client";

export default function TypographySpecimen() {
  return (
    <section className="py-24 bg-[#F9F9F9] text-black dark:bg-[#0A0A0A] dark:text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">Typography <span className="text-[#F4C906]">Matters</span></h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Serif (Editorial)</p>
              <h3 className="text-6xl font-serif">Elegant & Timeless</h3>
              <p className="font-serif text-xl mt-4 text-gray-600 dark:text-gray-400">The quick brown fox jumps over the lazy dog.</p>
            </div>
            <div>
               <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Sans-Serif (Modern)</p>
               <h3 className="text-6xl font-sans font-bold">Bold & Direct</h3>
               <p className="font-sans text-xl mt-4 text-gray-600 dark:text-gray-400">The quick brown fox jumps over the lazy dog.</p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-white/5 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-white/10 flex items-center justify-center">
             <div className="text-center">
               <h4 className="text-4xl font-serif mb-2">Pairing <span className="font-sans font-bold text-[#F4C906]">Magic</span></h4>
               <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto">We find the perfect combination of typefaces to communicate your brand's unique voice.</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
