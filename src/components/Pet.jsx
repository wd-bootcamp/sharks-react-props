export default function Pet({ sound, emoji, name, onPet, isHungry }) {
    return (
        <div>
            {isHungry ? "Feed me" : sound}{" "}
            <button onClick={() => onPet(name)}>
                <span role="img" aria-label={name}>
                    {emoji}
                </span>
            </button>
        </div>
    );
}
