import readline from "readline/promises";
import { stdin, stdout } from "process";
import { readFile, writeFile } from "fs/promises";

const FILE = "product.json";

const getCart = async () => {
  const data = await readFile(FILE, "utf-8");
  const parsed = JSON.parse(data);
  return Array.isArray(parsed) ? parsed : [];
};

const saveCart = async (myCart) => {
  await writeFile(FILE, JSON.stringify(myCart, null, 2));
};

const addToCart = async (product) => {
  const myCart = await getCart();
  const isFound = myCart.find((item) => item.id === product.id);
  if (isFound) {
    isFound.qty += product.qty;
  } else {
    myCart.push(product);
  }
  await saveCart(myCart);
  console.log(`product added/updated with id ${product.id} into cart`);
};

const showCart = async () => {
  const data = await getCart();
  console.table(data);
  let total = 0;
  total = data.reduce((acc, item) => acc + item.price * item.qty, 0);
  console.log("Total amount to pay:", total);
};

const removeFromCart = async (id) => {
  const data = await getCart();
  const count = data.length;
  const mewData = data.filter((item) => item.id !== id);
  const newCount = mewData.length;
  if (count === newCount) {
    console.log(`Product with id ${id} not found`);
  } else {
    await saveCart(mewData);
    console.log(`Product with id ${id} removed from cart`);
  }
};

const updateQty = async (id, qty) => {
  if (!Number.isInteger(qty) || qty < 1) {
    console.log("Quantity must be a whole number, 1 or more");
    return;
  }
  const data = await getCart();
  const item = data.find((item) => item.id === id);
  if (!item) {
    console.log(`Product with id ${id} not found`);
    return;
  }
  item.qty = qty;
  await saveCart(data);
  console.log(`Quantity of ${item.name} is now ${qty}`);
};

const main = async () => {
  let choice;
  const cin = readline.createInterface({ input: stdin, output: stdout });
  do {
    console.log("Welcome to Flipkart 🤸");
    console.log("1.......... Show cart");
    console.log("2.......... Add Product");
    console.log("3.......... Remove Product");
    console.log("4.......... Update Quantity");
    console.log("5.......... Checkout");
    choice = await cin.question("Enter your choice:");
    switch (Number(choice)) {
      case 1:
        await showCart();
        break;
      case 2:
        let data = await cin.question("Enter id,name,price,qty:");
        const [id, name, price, qty] = data
          .split(",")
          .map((item) => item.trim());
        const product = {
          id: Number(id),
          name,
          price: Number(price),
          qty: Number(qty),
        };
        await addToCart(product);

        break;
      case 3:
        let pid = await cin.question("Enter product id to remove:");
        await removeFromCart(Number(pid));
        break;
      case 4:
        {
          const input = await cin.question("Enter id,new qty:");
          const [id, qty] = input.split(",").map((item) => Number(item.trim()));
          await updateQty(id, qty);
        }
        break;
      case 5:
        console.log("See you later");
        break;
      default:
        console.log("Invalid choice! try again 🛑");
    }
  } while (choice != 5);
  cin.close();
};

main();