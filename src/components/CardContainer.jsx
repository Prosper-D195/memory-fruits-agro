import React, { useState, useEffect } from 'react';
import FruitCard from './FruitCard';

function CardContainer() {
  const [fruits, setFruits] = useState([]);
  const [loading, setLoading] = useState(true);

  // Notre liste de fruits cibles pour le jeu de mémoire
  const fruitQueries = ['papaya', 'mango', 'avocado', 'guava', 'passion fruit', 'coconut', 'pineapple', 'banana'];

  useEffect(() => {
    const fetchFruitImages = async () => {
      try {
        const apiKey = import.meta.env.VITE_PEXELS_API_KEY;
        const fetchedFruits = [];

        // On boucle sur chaque fruit pour obtenir une belle image précise
        for (const fruit of fruitQueries) {
          const response = await fetch(
            `https://api.pexels.com/v1/search?query=${fruit}&per_page=1`,
            {
              headers: {
                Authorization: apiKey,
              },
            }
          );
          const data = await response.json();

          if (data.photos && data.photos.length > 0) {
            fetchedFruits.push({
              id: data.photos[0].id,
              name: fruit,
              image: data.photos[0].src.medium, // Format idéal pour nos cartes
            });
          }
        }

        setFruits(fetchedFruits);
        setLoading(false);
      } catch (error) {
        console.error("Erreur lors de la récupération des images Pexels :", error);
        setLoading(false);
      }
    };

    fetchFruitImages();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Chargement des fruits tropicaux...</div>;
  }

  return (
    <div className="card-container">
      <div className="grid-cards">
        {fruits.map((fruit) => (
          <FruitCard 
            key={fruit.id} 
            name={fruit.name} 
            image={fruit.image} 
          />
        ))}
      </div>
    </div>
  );
}

export default CardContainer;