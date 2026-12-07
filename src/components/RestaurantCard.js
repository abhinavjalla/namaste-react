import { RES_BASE_URL } from '../utils/constant';
const RestaurantCard = (props) => {
  const { info } = props.resData;
  return (
    <div className="res-card" style={{ backgroundColor: '#f0f0f0' }}>
      <img
        className="res-logo"
        alt="res-logo"
        src={RES_BASE_URL + info.cloudinaryImageId}
      />

      <h3>{info.name}</h3>
      <h4>Rating {info.avgRating} Stars</h4>
      <h4>{info.cuisines.join(', ')}</h4>
    </div>
  );
};

export default RestaurantCard;
