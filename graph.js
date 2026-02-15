class Graph {
  constructor(isDirected = false) {
    this.adjacencyList = new Map();
    this.isDirected = isDirected;
  }

  // Add a vertex to the graph
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  // Add an edge between two vertices
  addEdge(vertex1, vertex2) {
    // Add vertices if they don't exist
    this.addVertex(vertex1);
    this.addVertex(vertex2);

    // Add edge from vertex1 to vertex2
    this.adjacencyList.get(vertex1).push(vertex2);

    // If undirected, add edge from vertex2 to vertex1
    if (!this.isDirected) {
      this.adjacencyList.get(vertex2).push(vertex1);
    }
  }

  // Remove an edge between two vertices
  removeEdge(vertex1, vertex2) {
    if (this.adjacencyList.has(vertex1)) {
      this.adjacencyList.set(
        vertex1,
        this.adjacencyList.get(vertex1).filter((v) => v !== vertex2),
      );
    }

    // If undirected, remove edge from vertex2 to vertex1
    if (!this.isDirected && this.adjacencyList.has(vertex2)) {
      this.adjacencyList.set(
        vertex2,
        this.adjacencyList.get(vertex2).filter((v) => v !== vertex1),
      );
    }
  }

  // Check if an edge exists between two vertices
  hasEdge(vertex1, vertex2) {
    if (!this.adjacencyList.has(vertex1)) {
      return false;
    }
    return this.adjacencyList.get(vertex1).includes(vertex2);
  }

  // Print the graph
  printGraph() {
    console.log("\n=== Graph Structure ===");
    console.log(`Type: ${this.isDirected ? "Directed" : "Undirected"}`);
    console.log("Adjacency List:");

    for (let [vertex, neighbors] of this.adjacencyList) {
      console.log(`${vertex} -> [${neighbors.join(", ")}]`);
    }
    console.log("======================\n");
  }

  // Depth-First Search (DFS) - Iterative approach using stack
  dfs(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      console.log(`Vertex ${startVertex} does not exist in the graph.`);
      return [];
    }

    const visited = new Set();
    const stack = [startVertex];
    const result = [];

    while (stack.length > 0) {
      const vertex = stack.pop();

      if (!visited.has(vertex)) {
        visited.add(vertex);
        result.push(vertex);

        // Add neighbors to stack in reverse order to maintain left-to-right traversal
        const neighbors = this.adjacencyList.get(vertex);
        for (let i = neighbors.length - 1; i >= 0; i--) {
          if (!visited.has(neighbors[i])) {
            stack.push(neighbors[i]);
          }
        }
      }
    }

    return result;
  }

  // DFS Recursive approach (alternative implementation)
  dfsRecursive(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      console.log(`Vertex ${startVertex} does not exist in the graph.`);
      return [];
    }

    const visited = new Set();
    const result = [];

    const dfsHelper = (vertex) => {
      visited.add(vertex);
      result.push(vertex);

      const neighbors = this.adjacencyList.get(vertex);
      for (let neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(startVertex);
    return result;
  }

  // Breadth-First Search (BFS) using queue
  bfs(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      console.log(`Vertex ${startVertex} does not exist in the graph.`);
      return [];
    }

    const visited = new Set();
    const queue = [startVertex];
    const result = [];

    visited.add(startVertex);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      const neighbors = this.adjacencyList.get(vertex);
      for (let neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return result;
  }
}

// ==================== TESTING ====================

console.log("========================================");
console.log("GRAPH IMPLEMENTATION TESTING");
console.log("========================================");

// Test 1: Undirected Graph
console.log("\n--- TEST 1: Undirected Graph ---");
const undirectedGraph = new Graph(false);

// Add edges (this will automatically add vertices)
undirectedGraph.addEdge("A", "B");
undirectedGraph.addEdge("A", "C");
undirectedGraph.addEdge("B", "D");
undirectedGraph.addEdge("C", "E");
undirectedGraph.addEdge("D", "E");
undirectedGraph.addEdge("D", "F");

undirectedGraph.printGraph();

console.log("DFS Traversal (Iterative) starting from 'A':");
const dfsResult1 = undirectedGraph.dfs("A");
console.log(dfsResult1.join(" -> "));

console.log("\nDFS Traversal (Recursive) starting from 'A':");
const dfsRecursiveResult1 = undirectedGraph.dfsRecursive("A");
console.log(dfsRecursiveResult1.join(" -> "));

console.log("\nBFS Traversal starting from 'A':");
const bfsResult1 = undirectedGraph.bfs("A");
console.log(bfsResult1.join(" -> "));

// Test hasEdge
console.log("\n--- Testing hasEdge method ---");
console.log(`Edge A-B exists: ${undirectedGraph.hasEdge("A", "B")}`);
console.log(`Edge B-A exists: ${undirectedGraph.hasEdge("B", "A")}`);
console.log(`Edge A-F exists: ${undirectedGraph.hasEdge("A", "F")}`);

// Test removeEdge
console.log("\n--- Testing removeEdge method ---");
console.log("Removing edge A-C...");
undirectedGraph.removeEdge("A", "C");
undirectedGraph.printGraph();

// Test 2: Directed Graph
console.log("\n--- TEST 2: Directed Graph ---");
const directedGraph = new Graph(true);

directedGraph.addEdge(1, 2);
directedGraph.addEdge(1, 3);
directedGraph.addEdge(2, 4);
directedGraph.addEdge(3, 4);
directedGraph.addEdge(4, 5);
directedGraph.addEdge(3, 5);

directedGraph.printGraph();

console.log("DFS Traversal starting from vertex 1:");
const dfsResult2 = directedGraph.dfs(1);
console.log(dfsResult2.join(" -> "));

console.log("\nBFS Traversal starting from vertex 1:");
const bfsResult2 = directedGraph.bfs(1);
console.log(bfsResult2.join(" -> "));

// Test 3: Simple Triangle Graph
console.log("\n--- TEST 3: Simple Triangle (3 vertices) ---");
const triangleGraph = new Graph(false);

triangleGraph.addEdge("X", "Y");
triangleGraph.addEdge("Y", "Z");
triangleGraph.addEdge("Z", "X");

triangleGraph.printGraph();

console.log("DFS Traversal starting from 'X':");
const dfsResult3 = triangleGraph.dfs("X");
console.log(dfsResult3.join(" -> "));

console.log("\nBFS Traversal starting from 'X':");
const bfsResult3 = triangleGraph.bfs("X");
console.log(bfsResult3.join(" -> "));

// Test 4: Disconnected Graph
console.log("\n--- TEST 4: Disconnected Graph ---");
const disconnectedGraph = new Graph(false);

disconnectedGraph.addEdge("A", "B");
disconnectedGraph.addEdge("C", "D");
disconnectedGraph.addVertex("E");

disconnectedGraph.printGraph();

console.log(
  "DFS Traversal starting from 'A' (only visits connected component):",
);
const dfsResult4 = disconnectedGraph.dfs("A");
console.log(dfsResult4.join(" -> "));

console.log(
  "\nBFS Traversal starting from 'C' (only visits connected component):",
);
const bfsResult4 = disconnectedGraph.bfs("C");
console.log(bfsResult4.join(" -> "));

console.log("\n========================================");
console.log("ALL TESTS COMPLETED SUCCESSFULLY!");
console.log("========================================");
