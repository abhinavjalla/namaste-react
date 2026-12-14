import { useState, useEffect } from 'react';
import RestaurantCard from './RestaurantCard';

const Body = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  const [showTopRated, setShowTopRated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const response = await fetch('http://localhost:3000/api/restaurants');

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const result = await response.json();

        console.log('API response:', result);

        // Support both the Express wrapper and raw Swiggy response.
        const apiData = result.data?.data ?? result.data ?? result;

        // Find the card containing the restaurant collection.
        const restaurantCard = apiData.cards?.find(
          (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants,
        );

        const restaurants =
          restaurantCard?.card?.card?.gridElements?.infoWithStyle
            ?.restaurants ?? [];

        console.log('Restaurant list:', restaurants);

        setRestaurantList(restaurants);
      } catch (error) {
        console.error('Failed to fetch restaurants:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const displayedRestaurants = showTopRated
    ? restaurantList.filter(
        (restaurant) => Number(restaurant.info.avgRating) >= 4,
      )
    : restaurantList;

  if (loading) {
    return <h2>Loading restaurants...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => setShowTopRated(!showTopRated)}
        >
          {showTopRated ? 'Show All Restaurants' : 'Top Rated Restaurants'}
        </button>
      </div>

      <div className="res-container">
        {displayedRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
