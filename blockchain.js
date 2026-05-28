const crypto = require("crypto");

// Block Structure
class Block {
  constructor(index, data, previousHash = "") {
    this.index = index;
    this.timestamp = new Date().toString();
    this.data = data;
    this.previousHash = previousHash;
    this.nonce = 0;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return crypto
      .createHash("sha256")
      .update(
        this.index +
        this.timestamp +
        JSON.stringify(this.data) +
        this.previousHash +
        this.nonce
      )
      .digest("hex");
  }
}

// Blockchain using Array
let blockchain = [];

// Create Genesis Block
function createGenesisBlock() {
  let genesisBlock = new Block(0, "Genesis Block", "0");
  blockchain.push(genesisBlock);
}

// setBlock: add new block to blockchain
function setBlock(data) {
  let previousBlock = blockchain[blockchain.length - 1];

  let newBlock = new Block(
    blockchain.length,
    data,
    previousBlock.hash
  );

  blockchain.push(newBlock);
  return newBlock;
}

// getBlock: get block by index
function getBlock(index) {
  return blockchain[index];
}

// blocksExplorer: display all blocks
function blocksExplorer() {
  console.log("===== Blockchain Explorer =====");

  blockchain.forEach((block) => {
    console.log("---------------------------");
    console.log("Index:", block.index);
    console.log("Timestamp:", block.timestamp);
    console.log("Data:", block.data);
    console.log("Previous Hash:", block.previousHash);
    console.log("Hash:", block.hash);
    console.log("Nonce:", block.nonce);
  });
}

// mineBlock: Proof of Work mining
function mineBlock(block, difficulty) {
  let target = "0".repeat(difficulty);

  while (block.hash.substring(0, difficulty) !== target) {
    block.nonce++;
    block.hash = block.calculateHash();
  }

  console.log("Block mined successfully!");
  console.log("Hash:", block.hash);
  return block;
}

// Test Program
createGenesisBlock();

let block1 = setBlock({
  sender: "Ali",
  receiver: "Ahmad",
  amount: 50
});

mineBlock(block1, 3);

let block2 = setBlock({
  sender: "Sara",
  receiver: "Mona",
  amount: 100
});

mineBlock(block2, 3);

console.log(getBlock(1));

blocksExplorer();
