import React from "react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=80",
    alt: "Golden retriever sitting happily",
    caption: "Bailey loves new parks and long naps."
  },
  {
    src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
    alt: "Tabby cat looking into the camera",
    caption: "Milo is a curious cat who follows the sunbeams."
  },
  {
    src: "https://images.unsplash.com/photo-1552052781-5f2aebe10542?auto=format&fit=crop&w=1200&q=80",
    alt: "Playful beagle running outside",
    caption: "Cooper never says no to a game of fetch."
  },
  {
    src: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1200&q=80",
    alt: "Tortoiseshell kitten relaxing on a blanket",
    caption: "Luna is tiny, fearless, and purrs like a motor."
  },
  {
    src: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=1200&q=80",
    alt: "Corgi smiling with its tongue out",
    caption: "Nori greets everyone with a wiggle and a smile."
  },
  {
    src: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1200&q=80",
    alt: "Parrot perched on a branch",
    caption: "Kiwi loves learning new words and singing along."
  }
];

const PetGallery = () => {
  return (
    <section className="pet-gallery" aria-labelledby="pet-gallery-title">
      <div className="pet-gallery-header">
        <p className="pet-gallery-eyebrow">Pet Spotlight</p>
        <h2 id="pet-gallery-title">Say hello to our cutest adoptees</h2>
        <p className="pet-gallery-copy">
          Browse a few of the friendly faces waiting for a forever home. New
          arrivals show up every week—tap a card to learn more about them on the
          Pets page.
        </p>
      </div>
      <div className="pet-gallery-grid">
        {galleryImages.map((image, index) => (
          <figure className="pet-gallery-card" key={index}>
            <img src={image.src} alt={image.alt} loading="lazy" />
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default PetGallery;
