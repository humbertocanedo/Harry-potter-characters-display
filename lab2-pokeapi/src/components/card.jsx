
export const Card = ({ index, total, name, house, actor, species, patronus, ancestry, alive, image }) => {
    return (
        <section style={{ minHeight: 250 }}>
            <h2>#{index + 1} / {total} — {name}</h2>
            { image
                ? <img src={image} alt={name} style={{ height: 200 }} />
                : <p>Sin imagen</p>
            }
            <ul>
                <li><strong>Casa:</strong> {house || 'Desconocida'}</li>
                <li><strong>Especie:</strong> {species}</li>
                <li><strong>Ascendencia:</strong> {ancestry || 'Desconocida'}</li>
                <li><strong>Patronus:</strong> {patronus || 'Desconocido'}</li>
                <li><strong>Actor:</strong> {actor || 'Desconocido'}</li>
                <li><strong>Estado:</strong> {alive ? 'Vivo' : 'Muerto'}</li>
            </ul>
        </section>
    )
}
