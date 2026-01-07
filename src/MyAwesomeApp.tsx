
export default function MyAwesomeApp() {

    const firstName = 'Diego';
    const lastName = 'Esparza';

    const favoritedGames = ['Zelda', 'COD', 'RE']
    const isActive = false;
    const address = {
        zipcode: 'abc-123',
        country: 'México',
    }
    return (
        <>
            <h1>{firstName}</h1>
            <h3>{lastName}</h3>
            <p>{favoritedGames.join(',')}</p>
            <h1>{isActive ? 'Activo' : 'No activo'}</h1>
            <p>{JSON.stringify(address)}</p>
        </>
    )
}
