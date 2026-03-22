import { LinkedList } from "./linkedList.js";

// example uses class syntax - adjust as necessary
const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());

list.removeAt(3);
console.log(list.toString());

list.insertAt(3, "penguin", "bear", "Oggy")
console.log(list.toString());