import type { CSSProperties } from "react";
3
export default function MyAwesomeApp() {

    const firstName = 'Diego';
    const lastName = 'Esparza';

    const favoritedGames = ['Zelda', 'COD', 'RE']
    const isActive = false;
    const address = {
        zipcode: 'abc-123',
        country: 'México',
    }

    const myStyles: CSSProperties = {
        backgroundColor: 'red',
        borderRadius: 10,
        padding: 10,
        marginTop: 30,
    }
    return (
        <>
            <h1>{firstName}</h1>
            <h3>{lastName}</h3>
            <p>{favoritedGames.join(',')}</p>
            <h1>{isActive ? 'Activo' : 'No activo'}</h1>
            <p>{JSON.stringify(address)}</p>

            <p style={myStyles}>{JSON.stringify(address)}</p>
        </>
    )
}
