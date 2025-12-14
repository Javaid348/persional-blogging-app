const posts = [
  {
    id: '1',
    title: 'My First Blog Post',
    author: 'Javaid Hussain',
    date: '2025-1-15',
    excerpt: 'This is a short excerpt for my very first blog post. It\'s exciting to start this journey!',
    content: `
      <h2>Welcome to My Blog!</h2>
      <p>This is the full content of my first blog post. I\'ll be sharing my thoughts, experiences, and learnings here.</p>
      <p>Stay tuned for more updates!</p>
    `,
  },
  {
    id: '2',
    title: 'A Deep Dive into React Hooks',
    author: 'John Smith',
    date: '2023-12-14',
    excerpt: 'Exploring the power and simplicity of React Hooks for state management and side effects.',
    content: `
      <h2>Understanding React Hooks</h2>
      <p>React Hooks revolutionize how we write React components. They allow us to use state and other React features without writing a class.</p>
      <h3>useState</h3>
      <p><code>useState</code> is a Hook that lets you add React state to function components. It returns a pair: the current state value and a function that lets you update it.</p>
      <h3>useEffect</h3>
      <p><code>useEffect</code> is a Hook that lets you perform side effects in function components. Data fetching, setting up a subscription, and manually changing the DOM in React components are all examples of side effects.</p>
    `,
  },
  {
    id: '3',
    title: 'The Future of Web Development',
    author: 'Javaid Hussain',
    date: '2025-12-14',
    excerpt: 'A look into emerging technologies and trends that will shape the web development landscape.',
    content: `
      <h2>Emerging Web Technologies</h2>
      <p>The web development landscape is constantly evolving. Here are some key areas to watch:</p>
      <ul>
        <li>WebAssembly for high-performance applications</li>
        <li>Serverless architectures and edge computing</li>
        <li>AI and Machine Learning integration in the browser</li>
        <li>Advanced CSS features and animations</li>
      </ul>
      <p>It\'s an exciting time to be a web developer!</p>
    `,
  },
];

export default posts;
