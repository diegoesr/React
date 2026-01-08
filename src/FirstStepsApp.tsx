import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
  productName: string;
  quantity: number;

}

const itemsInCart: ItemInCart[] = [
  { productName: 'Nintendo Switch 2', quantity: 1 },
  { productName: 'Pro controller', quantity: 4 },
  { productName: 'Super smash', quantity: 9 },

]


export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de compras</h1>

      {
        itemsInCart.map(({ productName, quantity }) => (
          <ItemCounter key={productName} name={productName} quantity={quantity} />

        ))


      }

      {/* <ItemCounter name="Nintendo Switch 2" quantity={1} />
      <ItemCounter name="Pro controller" quantity={2} />
      <ItemCounter name="Smash" quantity={3} /> */}

    </>


  );
}
