class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }

  // Insert node into BST
  insert(data) {
    const newNode = new Node(data);

    if (!this.root) {
      this.root = newNode;
    } else {
      this.insertNode(this.root, newNode);
    }
  }

  insertNode(node, newNode) {
    if (newNode.data < node.data) {
      if (node.left === null) {
        node.left = newNode;
      } else {
        this.insertNode(node.left, newNode);
      }
    } else if (newNode.data > node.data) {
      if (node.right === null) {
        node.right = newNode;
      } else {
        this.insertNode(node.right, newNode);
      }
    }
  }

  // search
  search(data, node = this.root) {
    if (node === null) {
      return false;
    }

    if (data === node.data) {
      return true;
    } else if (data < node.data) {
      return this.search(data, node.left);
    } else if (data > node.data) {
      return this.search(data, node.right);
    }
  }

  findMin(node = this.root) {
    if (!this.root) {
      return null;
    }

    while (node.left) {
      node = node.left;
    }

    return node.data;
  }
}

const tree = new BinaryTree();
tree.insert(1);
tree.insert(5);
tree.insert(9);
tree.insert(15);
tree.insert(3);
tree.insert(8);
tree.insert(2);

console.log(JSON.stringify(tree.root, null, 2));
console.log('Min val in tree:', tree.findMin());