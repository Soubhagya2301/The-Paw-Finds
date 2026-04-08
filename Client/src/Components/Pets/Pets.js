import React, { useEffect, useState } from "react";
import PetsViewer from "./PetsViewer";
import { useAuthContext } from "../../hooks/UseAuthContext";

// Fallback demo pets (with INR support amounts) shown when no approved pets are returned
const demoPets = [
  {
    name: "Mango",
    type: "Dog",
    age: "2 years",
    area: "Bangalore, KA",
    updatedAt: "2026-03-01T10:00:00.000Z",
    imageUrl: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=1200&q=80",
    amount: 2500
  },
  {
    name: "Chai",
    type: "Cat",
    age: "1 year",
    area: "Mumbai, MH",
    updatedAt: "2026-03-05T15:30:00.000Z",
    imageUrl: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1200&q=80",
    amount: 1800
  },
  {
    name: "Gulab",
    type: "Rabbit",
    age: "6 months",
    area: "Delhi, DL",
    updatedAt: "2026-03-09T08:45:00.000Z",
    imageUrl: "https://images.unsplash.com/photo-1518796745738-41048802f99a?auto=format&fit=crop&w=1200&q=80",
    amount: 900
  },
  {
    name: "Kaju",
    type: "Dog",
    age: "3 years",
    area: "Hyderabad, TS",
    updatedAt: "2026-02-27T12:10:00.000Z",
    imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
    amount: 3200
  }
];

const Pets = () => {
  const [filter, setFilter] = useState("all");
  const [petsData, setPetsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuthContext();

  useEffect(() => {
    const fetchRequests = async () => {
      if (!user || !user.token) {
        setError('User is not authenticated');
        setLoading(false);
        return;
      }
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/approvedPets`, {
          headers: {
            'Authorization': `Bearer ${user.token}`
          }
        });
        if (!response.ok) {
          throw new Error('Failed to fetch pets data');
        }
        const data = await response.json();
        console.log(data)
        setPetsData(data);
        setError(null);
      } catch (error) {
        console.error(error);
        setError('An error occurred while fetching the data');
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [user]);

  const applyFilter = (list) =>
    list.filter((pet) => (filter === "all" ? true : pet.type === filter));

  const filteredPets = applyFilter(petsData);
  const fallbackFiltered = applyFilter(demoPets);
  const finalPets = filteredPets.length > 0 ? filteredPets : fallbackFiltered;

  return (
    <>
      <div className="filter-selection">
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">All Pets</option>
          <option value="Dog">Dogs</option>
          <option value="Cat">Cats</option>
          <option value="Rabbit">Rabbits</option>
          <option value="Bird">Birds</option>
          <option value="Fish">Fish</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div className="pet-container">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : finalPets.length > 0 ? (
          finalPets.map((petDetail, index) => (
            <PetsViewer pet={petDetail} key={index} />
          ))
        ) : (
          <p className="oops-msg">Oops!... No pets available</p>
        )}
      </div>
    </>
  );
};

export default Pets;
