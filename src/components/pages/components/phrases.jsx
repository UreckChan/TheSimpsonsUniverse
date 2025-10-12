const Phrases = ({ index, element }) => {
  if (!element) return null;

  return (
    <div className="phrase mb-2" key={index}>
      <blockquote className="cites pl-4 border-l-4 p-4 rounded">
        <p
          key={index}
          className="text-lg italic line-clamp-4"
        >
          "{element}"
        </p>
      </blockquote>
    </div>
  );
};

export default Phrases;
