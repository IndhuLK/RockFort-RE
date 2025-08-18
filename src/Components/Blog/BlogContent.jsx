import React from "react";

const BlogContent = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 
    text-gray-800 leading-relaxed font-family">
      {/* Introduction */}
      <h2 className="text-xl sm:text-2xl font-bold mb-3">Introduction</h2>
      <p className="mb-6 text-gray-600 text-base sm:text-lg">
        When it comes to buying property, one golden rule always stands strong:
        location is everything. Whether you’re a first-time homeowner or an
        investor, the value and future of your property depend heavily on where
        it’s located.
      </p>

      {/* Connectivity & Convenience */}
      <h3 className="text-xl sm:text-2xl font-bold mb-2">Connectivity & Convenience</h3>
      <p className="mb-2 text-gray-600 text-base sm:text-lg">
        A good location ensures you’re never too far from essentials—like
        schools, hospitals, shopping areas, and public transport. A
        well-connected property saves time, boosts quality of life, and appeals
        to future buyers or tenants.
      </p>
      <p className="italic text-gray-600 mb-6 text-base sm:text-lg">
        <span className="font-semibold">Example:</span> Buying a villa in a
        fast-developing suburb with metro access and highway connectivity offers
        long-term advantages over a slightly cheaper but isolated property.
      </p>

      {/* Development Potential */}
      <h3 className="text-xl sm:text-2xl font-bold mb-2">
        Development Potential & Appreciation
      </h3>
      <p className="mb-2 text-gray-600 text-base sm:text-lg">
        Areas with upcoming infrastructure projects, new schools, tech parks, or
        transportation links tend to see significant property value appreciation
        over time.
      </p>
      <p className="italic text-gray-600 mb-6 text-base sm:text-lg">
        <span className="font-semibold">Tip:</span> Look for zones marked in
        government development plans or areas near IT corridors, industrial
        zones, or SEZs.
      </p>

      {/* Quality of Life */}
      <h3 className="text-xl sm:text-2xl font-bold mb-2">Quality of Life</h3>
      <p className="mb-6 text-gray-600 text-base sm:text-lg">
        A peaceful, clean, and safe neighborhood enhances daily living. Families
        with kids prefer areas with parks, low traffic, and community spaces.
        Noise levels, water availability, and air quality also matter in the long
        run.
      </p>

      {/* Better Resale & Rental Returns */}
      <h3 className="text-xl sm:text-2xl font-bold mb-2">
        Better Resale & Rental Returns
      </h3>
      <p className="mb-6 text-gray-600 text-base sm:text-lg">
        Properties in good locations not only sell faster but also earn higher
        resale and rental value. Tenants and buyers are always willing to pay
        more for convenience and surroundings.
      </p>

      {/* Risks of Choosing Wrong Location */}
      <h3 className="text-xl sm:text-2xl font-bold mb-2">
        Risks of Choosing the Wrong Location
      </h3>
      <p className="mb-6 text-gray-600 text-base sm:text-lg">
        Even a well-designed property can turn into a liability if located in a
        flood-prone zone, poorly connected area, or a region with unclear legal
        titles. Don’t let a low price tag distract you from location drawbacks.
      </p>

      {/* Final Thoughts */}
      <h3 className="text-xl sm:text-2xl font-bold mb-2">Final Thoughts</h3>
      <p className="text-gray-600 text-base sm:text-lg">
        When buying a property, remember: you can renovate a house, but you
        can’t move its location. Always visit the area, check nearby
        developments, and speak to locals if possible. A well-located property
        will serve you better now—and even better in the future.
      </p>
    </section>
  );
};

export default BlogContent;
