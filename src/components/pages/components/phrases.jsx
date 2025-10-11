

const Phrases = ({ index, element }) => {
    if (!element ) {
        return;
    }
    return (
        <div className="phrase mb-2" key={index}>
            <blockquote class="cites pl-4 border-l-4 p-4 rounded">
            <p key={index} class="text-lg italic">"{element}"</p>
            </blockquote>

        </div>
    );
};

export default Phrases;
