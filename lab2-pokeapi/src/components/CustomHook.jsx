
import { useFetch } from '../useFetch';
import { useCounter } from '../useCounter';
import { Loading } from './loading';
import { Card } from './card';

export const CustomHook = () => {
    const { counter, decrement, increment } = useCounter(0);
    const { data, isLoading } = useFetch('https://hp-api.onrender.com/api/characters');

    const characters = data ?? [];
    const character = characters[counter];
    const total = characters.length;

    return (
    <>
        <h1>Personajes de Harry Potter</h1>
        <hr/>
        {isLoading ? <Loading/>
                : character && (
                    <Card
                        index={counter}
                        total={total}
                        name={character.name}
                        house={character.house}
                        actor={character.actor}
                        species={character.species}
                        patronus={character.patronus}
                        ancestry={character.ancestry}
                        alive={character.alive}
                        image={character.image}
                    />
                )}
          <button className='btn btn-primary' onClick={ () => decrement() } disabled={counter === 0}>Anterior</button>
          <button className='btn btn-primary' onClick={ () => increment() } disabled={counter === total - 1}>Siguiente</button>
        </>
    )
}
