

const Character = ({ image, name, description }) => {
  return (
    <div className="character-card flex flex-col items-start rounded-lg shadow-md p-4">
      <img src={image} alt={name} className="mb-2" />
      <h2 className="text-lg font-semibold">{name}</h2>
      <p className="text-sm ">{description}</p>
    </div>
  );
};

export default Character;