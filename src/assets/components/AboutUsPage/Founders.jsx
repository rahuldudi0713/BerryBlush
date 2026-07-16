import React from 'react';

const Founders = () => {
  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-4xl md:text-5xl text-primary-dark font-bold text-center font-fancy mb-12">
        Meet The Founders
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col items-center text-center group">
          <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-pink-200 shadow-xl group-hover:border-pink-400 transition-colors">
            <img src="../../public/AboutUs/aavya.jpeg" alt="Founder" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 font-poppins">Aavya Srivastava</h3>
          <p className="text-pink-600 font-semibold mb-3 uppercase tracking-wider text-sm">Founder & CEO</p>
          <p className="text-gray-600 leading-relaxed px-4">
            With over a decade of experience in fashion curation, <span className='text-primary-dark font-bold'>Aavya</span> founded BerryBlush to make high-end accessory trends accessible to everyone without the premium price tag.
          </p>
        </div>

        <div className="flex flex-col items-center text-center group">
          <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-purple-200 shadow-xl group-hover:border-purple-400 transition-colors">
            <img src="https://i.pinimg.com/736x/21/5d/df/215ddf9d77f154030d3db6af0ccf67eb.jpg" alt="Co-Founder" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 font-poppins">Rahul</h3>
          <p className="text-purple-600 font-semibold mb-3 uppercase tracking-wider text-sm">Co-Founder & COO</p>
          <p className="text-gray-600 leading-relaxed px-4">
            <span className='text-primary-dark font-bold'>Rahul's</span> sharp eye for logistics and sustainable sourcing ensures that every piece of jewelry not only looks stunning but is delivered to your door reliably and responsibly.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Founders;