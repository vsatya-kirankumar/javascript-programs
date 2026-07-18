import { Readable } from "stream";

const rivers = [
  "amazon",
  "Ganges",
  "nile",
  "yangtze",
  "mississippi",
  "yenisei",
];

class ArrayStream extends Readable {
  constructor(array) {
    super({objectMode: true});
    this.array = array;
    this.index = 0;
  }

  _read() {
    if (this.index < this.array.length) {
      const chunk = {
        name: this.array[this.index],
        length: this.array[this.index].length,
        index: this.index,
      };
      //const chunk = this.array[this.index];
      this.push(chunk);
      this.index++;
    } else {
      this.push(null);
    }
  }
}

const riverStream = new ArrayStream(rivers);
console.log("riverStream= ",riverStream);
riverStream.on("data", (chunk) => {
  console.log(chunk);
});
riverStream.on("end", () => {
  console.log("No more rivers to read.");
});
