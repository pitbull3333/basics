interface Pokemon {
  name: string;
  imgSrc?: string;
}
interface NavBarProps {
  setPokemonName: (name: string) => void;
  pokemonList: Pokemon[];
}

function NavBar({setPokemonName,pokemonList}:NavBarProps){
    return <nav>
        <ul>
            {pokemonList.map((article) => (
                <li key={article.name}>
                    <button type="button" onClick={() => setPokemonName(article.name)}>{article.name}</button>
                </li>
            ))}
        </ul>
    </nav>;
}

export default NavBar;