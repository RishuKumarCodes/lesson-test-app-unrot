export interface InteractiveElement {
  type: "toggle" | "chips" | "input" | "list";
  label: string;
  items?: string[];
  placeholder?: string;
}

export interface Step {
  id: string;
  subtitle: string;
  title: string;
  content: string;
  insight: string;
  interactive?: InteractiveElement;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  stepCount: number;
  color: string;
  steps: Step[];
}

export const LESSONS: Lesson[] = [
  {
    id: "1",
    title: "Understanding RAG",
    description:
      "Learn how Retrieval-Augmented Generation enhances AI with external knowledge.",
    duration: "12 min",
    level: "Beginner",
    stepCount: 4,
    color: "#00f2fe",
    steps: [
      {
        id: "s1-1",
        subtitle: "RETRIEVAL-AUGMENTED GENERATION",
        title: "What is RAG?",
        content:
          "RAG is a technique that enhances Large Language Models by giving them access to external knowledge. Instead of relying solely on training data, the model retrieves relevant documents at query time to produce more accurate, grounded responses.",
        insight: "Combines retrieval + generation for smarter AI",
        interactive: {
          type: "toggle",
          label: "Click to toggle RAG on/off",
        },
      },
      {
        id: "s1-2",
        subtitle: "FEEDING KNOWLEDGE INTO THE SYSTEM",
        title: "Step 1: Document Ingestion",
        content:
          "First, you collect your knowledge base — documents, articles, FAQs, code, or any text data. These documents are split into smaller chunks (typically 200–1000 tokens) so each piece carries focused, meaningful context.",
        insight: "Documents → Chunks → Ready for embedding",
        interactive: {
          type: "chips",
          label: "Click a document to select it, then chunk it",
          items: [
            "📄 Company FAQ.pdf",
            "📄 Product Manual.docx",
            "📄 API Reference.md",
            "📄 Support Tickets.csv",
          ],
        },
      },
      {
        id: "s1-3",
        subtitle: "TURNING TEXT INTO MATH",
        title: "Step 2: Creating Embeddings",
        content:
          "Each chunk is passed through an embedding model (like OpenAI's text-embedding-ada-002) that converts text into a high-dimensional vector — a list of numbers that captures the semantic meaning. Similar concepts end up close together in vector space.",
        insight: '"How are you?" → [0.023, -0.841, 0.119, ...]',
        interactive: {
          type: "input",
          label: "Type any text below and convert it to an embedding",
          placeholder: "How to reset password?",
        },
      },
      {
        id: "s1-4",
        subtitle: "STORING AND INDEXING VECTORS",
        title: "Step 3: Vector Database",
        content:
          "These embedding vectors are stored in a vector database (like Pinecone, Weaviate, or pgvector). The database uses specialized indexes (HNSW, IVF) to enable lightning-fast similarity searches across millions of vectors.",
        insight: "Optimized for nearest-neighbor search",
        interactive: {
          type: "list",
          label: "Click vectors to store them in the database",
          items: [
            "doc_001  To reset your password, go to Settings →...",
            "doc_002  Two-factor authentication can be enabled...",
            "doc_003  Account recovery requires email verifica...",
            "doc_004  API keys can be generated from the Devel...",
          ],
        },
      },
    ],
  },
  {
    id: "2",
    title: "Intro to Neural Networks",
    description:
      "Understand the building blocks of modern deep learning from neurons to layers.",
    duration: "15 min",
    level: "Beginner",
    stepCount: 3,
    color: "#a855f7",
    steps: [
      {
        id: "s2-1",
        subtitle: "THE BASICS",
        title: "What is a Neuron?",
        content:
          "A neuron is the basic unit of a neural network. It receives inputs, multiplies them by weights, sums them up, and passes the result through an activation function. Inspired by biological neurons in the human brain.",
        insight: "Input × Weight → Activation → Output",
        interactive: {
          type: "toggle",
          label: "Toggle the activation function on/off",
        },
      },
      {
        id: "s2-2",
        subtitle: "STACKING LAYERS",
        title: "Layers & Depth",
        content:
          'Neurons are organized in layers. The first is the input layer, the last is the output layer, and everything in between is a "hidden" layer. More hidden layers = deeper network = more complex patterns learned.',
        insight: "Deeper networks learn more abstract features",
        interactive: {
          type: "chips",
          label: "Tap a layer to inspect it",
          items: [
            "🔷 Input Layer",
            "🔶 Hidden Layer 1",
            "🔶 Hidden Layer 2",
            "🔷 Output Layer",
          ],
        },
      },
      {
        id: "s2-3",
        subtitle: "TRAINING",
        title: "Backpropagation",
        content:
          'The network learns by comparing its output to the desired output (the "loss"), then propagating error signals backwards through the network to adjust weights. This process is called backpropagation, and it\'s repeated thousands of times.',
        insight: "Loss → Gradients → Weight Updates → Better Predictions",
        interactive: {
          type: "input",
          label: "Enter a learning rate to see the effect",
          placeholder: "0.001",
        },
      },
    ],
  },
  {
    id: "3",
    title: "Prompt Engineering 101",
    description:
      "Craft better prompts to get more accurate, consistent LLM outputs.",
    duration: "10 min",
    level: "Intermediate",
    stepCount: 3,
    color: "#f59e0b",
    steps: [
      {
        id: "s3-1",
        subtitle: "THE FUNDAMENTALS",
        title: "What is a Prompt?",
        content:
          "A prompt is any text you give to an LLM as input. The quality of your prompt directly influences the quality of the response. Good prompting is an art that involves being specific, providing context, and setting clear expectations.",
        insight: "Garbage in → Garbage out. Clarity in → Quality out.",
        interactive: {
          type: "toggle",
          label: "Toggle between a vague and a clear prompt",
        },
      },
      {
        id: "s3-2",
        subtitle: "ADVANCED TECHNIQUES",
        title: "Few-Shot Prompting",
        content:
          "Few-shot prompting gives the model examples of the task you want to perform. By showing 2-5 examples input→output pairs, the model understands the pattern and applies it to your actual query.",
        insight: "More examples = better pattern recognition",
        interactive: {
          type: "chips",
          label: "Pick a prompting technique to learn about",
          items: ["Zero-shot", "One-shot", "Few-shot", "Chain-of-Thought"],
        },
      },
      {
        id: "s3-3",
        subtitle: "SYSTEM PROMPTS",
        title: "Setting Personas",
        content:
          "System prompts are instructions given to the model before the conversation starts. They define the model's persona, knowledge, response format, and limits. A well-crafted system prompt can dramatically shape the user experience.",
        insight: "System prompt = the model's personality & rules",
        interactive: {
          type: "input",
          label: "Write a system prompt for a customer support bot",
          placeholder: "You are a helpful customer support agent...",
        },
      },
    ],
  },
  {
    id: "4",
    title: "Git & Version Control",
    description:
      "Master the fundamentals of Git for collaborative software development.",
    duration: "8 min",
    level: "Beginner",
    stepCount: 3,
    color: "#ef4444",
    steps: [
      {
        id: "s4-1",
        subtitle: "WHY VERSION CONTROL?",
        title: "The Problem Git Solves",
        content:
          "Without version control, teams work on the same files and constantly overwrite each other's work. Git tracks every change ever made, who made it, and why — creating a full time-travel history for your codebase.",
        insight: "Never lose work. Always know who changed what.",
        interactive: {
          type: "toggle",
          label: 'Toggle between "No Git" and "With Git" workflow',
        },
      },
      {
        id: "s4-2",
        subtitle: "CORE CONCEPTS",
        title: "Commits & Branches",
        content:
          "A commit is a snapshot of your code at a point in time. A branch is an independent line of development. You create a branch to work on a feature, then merge it back into the main branch when done.",
        insight: "Branch → Commit → Merge → Repeat",
        interactive: {
          type: "chips",
          label: "Tap a command to see what it does",
          items: ["git commit", "git branch", "git merge", "git rebase"],
        },
      },
      {
        id: "s4-3",
        subtitle: "COLLABORATION",
        title: "Pull Requests",
        content:
          "A Pull Request (PR) is how you propose changes to a shared repository. It lets teammates review your code, leave comments, request changes, and ultimately approve the merge. PRs are the backbone of collaborative development.",
        insight: "PR = Code review + Discussion + Safe merge",
        interactive: {
          type: "list",
          label: "Steps in a typical PR workflow",
          items: [
            "1. Create a feature branch",
            "2. Push commits to your branch",
            "3. Open a Pull Request",
            "4. Review & address feedback",
            "5. Merge to main",
          ],
        },
      },
    ],
  },
  {
    id: "5",
    title: "API Design Principles",
    description:
      "Learn how to design clean, consistent, and developer-friendly REST APIs.",
    duration: "14 min",
    level: "Advanced",
    stepCount: 4,
    color: "#10b981",
    steps: [
      {
        id: "s5-1",
        subtitle: "THE FOUNDATION",
        title: "What Makes a Good API?",
        content:
          "A good API is predictable, consistent, and easy to use. It follows established conventions for naming, versioning, and error handling. Developers should be able to guess how an endpoint works before reading the docs.",
        insight: "Convention over configuration — always.",
        interactive: {
          type: "toggle",
          label: "Toggle between a bad and a good API design",
        },
      },
      {
        id: "s5-2",
        subtitle: "HTTP METHODS",
        title: "REST Conventions",
        content:
          "REST uses HTTP methods to define intent. GET retrieves data, POST creates it, PUT/PATCH updates it, and DELETE removes it. Resources are nouns (never verbs), and they're organized hierarchically in the URL path.",
        insight: "GET /users/123 > GET /getUserById?id=123",
        interactive: {
          type: "chips",
          label: "Tap an HTTP method to see its purpose",
          items: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        },
      },
      {
        id: "s5-3",
        subtitle: "ERROR HANDLING",
        title: "Meaningful Status Codes",
        content:
          "Status codes tell clients what happened. 2xx means success, 4xx means the client made a mistake, 5xx means the server failed. Always include a descriptive error message in the response body, not just the code.",
        insight: "Never return 200 OK with an error inside the body.",
        interactive: {
          type: "list",
          label: "Common status codes and their meanings",
          items: [
            "200 OK — Request succeeded",
            "201 Created — Resource created",
            "400 Bad Request — Invalid input",
            "401 Unauthorized — Auth required",
            "404 Not Found — Resource missing",
            "500 Internal Error — Server failed",
          ],
        },
      },
      {
        id: "s5-4",
        subtitle: "VERSIONING",
        title: "Evolving Without Breaking",
        content:
          "APIs need to evolve, but you can't break existing clients. Versioning allows you to introduce breaking changes in a new API version (/v2/) while keeping the old version running. Always version from day one.",
        insight: "/v1/ never disappears once clients depend on it.",
        interactive: {
          type: "input",
          label: "Design an endpoint for fetching a user's orders",
          placeholder: "GET /v1/users/{id}/orders",
        },
      },
    ],
  },
];
