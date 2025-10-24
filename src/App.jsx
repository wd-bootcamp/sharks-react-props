import "./styles.css";
import Pet from "./components/Pet";

export default function App() {
    function handlePet(name) {
        console.log("I'm a ....", name);
    }
    return (
        <div>
            <Pet
                sound="Meow"
                emoji="🐈"
                name="Cat"
                onPet={handlePet}
                isHungry
            />
            <Pet
                sound="Woof"
                emoji="🐕"
                name="Dog"
                onPet={handlePet}
                isHungry
            />
            <Pet sound="Squeak" emoji="🐁" name="Mouse" onPet={handlePet} />
        </div>
    );
}
