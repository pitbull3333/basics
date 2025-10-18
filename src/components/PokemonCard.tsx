interface Pokemon {
  name: string;
  imgSrc?: string | undefined;
}
interface PokemonCard {
  pokemon: Pokemon;
};

function PokemonCard({ pokemon }: PokemonCard) {
  return <figure>
      {pokemon.imgSrc !== undefined ? (<img src={pokemon.imgSrc} alt={pokemon.name}/>) : (<p>???</p>)}
      <figcaption>{pokemon.name}</figcaption>
  </figure>;
}

export default PokemonCard;