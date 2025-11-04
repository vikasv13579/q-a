export const questionsData = {
  HTML: [
    // 🌱 BASIC (0–1 Year)
    {
      q: "What is HTML and why is it important?",
      a: "HTML (HyperText Markup Language) is the backbone of every web page. It structures the content of a website using tags and elements. It provides meaning to content — such as headings, paragraphs, links, and images — making it readable by both users and browsers.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are tags and elements in HTML?",
      a: "A tag is a keyword enclosed in angle brackets that defines how a browser should interpret content. An element consists of an opening tag, content, and a closing tag — for example: <p>Hello</p> is a paragraph element.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the purpose of the <!DOCTYPE html> declaration?",
      a: "The <!DOCTYPE html> declaration defines the document type and version of HTML used. In HTML5, it ensures the browser renders the page in standards-compliant mode.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "Explain the difference between block-level and inline elements.",
      a: "Block-level elements occupy the full width of their container and always start on a new line (e.g., <div>, <p>, <section>), while inline elements only take up as much width as necessary (e.g., <span>, <a>, <em>).",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are self-closing tags in HTML?",
      a: "Self-closing tags are elements that don’t need closing tags because they don’t wrap any content. Examples include <img>, <br>, <hr>, and <input>.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the difference between <div> and <span>?",
      a: "<div> is a block-level element used for grouping larger sections of content, while <span> is an inline element used for styling small portions of text or inline content.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the use of the <head> tag?",
      a: "The <head> tag contains metadata about the document — such as the title, links to stylesheets, scripts, meta descriptions, and SEO-related information. It does not display any visible content.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are attributes in HTML?",
      a: "Attributes provide extra information about HTML elements, usually in name/value pairs. Example: <img src='logo.png' alt='Company logo'> — here 'src' and 'alt' are attributes.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How can you comment code in HTML?",
      a: "You can comment in HTML using <!-- comment text -->. Comments are ignored by the browser and used for notes or documentation.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the difference between <b> and <strong> tags?",
      a: "<b> makes text bold visually, but <strong> conveys importance semantically, which helps accessibility and SEO. Prefer <strong> when emphasizing meaning.",
      level: "Basic",
      frequency: "Common",
    },

    // ⚙️ INTERMEDIATE (1–3 Years)
    {
      q: "What are semantic tags and why are they important?",
      a: "Semantic tags describe the meaning of content to browsers and developers. Examples include <header>, <footer>, <nav>, <article>, and <section>. They improve accessibility, maintainability, and SEO.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are the new features introduced in HTML5?",
      a: "HTML5 introduced semantic elements, native audio/video support, the canvas API, localStorage/sessionStorage, geolocation API, and form enhancements such as new input types and attributes.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "Explain the difference between HTML and XHTML.",
      a: "XHTML is a stricter XML-based version of HTML. All elements must be properly nested, lowercase, and self-closed if empty. HTML5 is more forgiving in syntax and widely used today.",
      level: "Intermediate",
      frequency: "Rare",
    },
    {
      q: "What is the purpose of the alt attribute in images?",
      a: "The alt attribute provides alternative text that describes the image if it fails to load. It is essential for accessibility and SEO, as screen readers use it to describe images to visually impaired users.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How can you include CSS and JavaScript in an HTML file?",
      a: "You can include CSS using the <link rel='stylesheet' href='style.css'> tag and JavaScript using <script src='app.js'></script>.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is the difference between id and class attributes?",
      a: "The id attribute uniquely identifies a single element, while class can be reused for multiple elements. Example: id='header' vs class='button'.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are forms and form elements in HTML?",
      a: "Forms are used to collect user input. Common form elements include <input>, <textarea>, <select>, <button>, and <label>. Form data can be sent to a server using HTTP methods like GET or POST.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are data-* attributes in HTML?",
      a: "Data attributes allow embedding custom data into HTML elements. Example: <div data-user-id='101'></div>. This data can be accessed via JavaScript using the dataset API.",
      level: "Intermediate",
      frequency: "Often",
    },
    {
      q: "What is the difference between localStorage and sessionStorage?",
      a: "Both are HTML5 Web Storage APIs. localStorage persists data indefinitely, while sessionStorage stores data for the duration of the browser session.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are HTML entities and why are they used?",
      a: "HTML entities represent special characters in HTML. For example, &lt; for < and &amp; for &. They prevent browsers from misinterpreting symbols as HTML code.",
      level: "Intermediate",
      frequency: "Often",
    },

    // 🚀 ADVANCED (3–5 Years)
    {
      q: "What are meta tags and their role in SEO?",
      a: "Meta tags provide metadata such as description, keywords, author, and viewport settings. For example, <meta name='description' content='Best online courses'> improves SEO and page responsiveness.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is the purpose of the <canvas> element?",
      a: "The <canvas> element provides a drawing surface that allows developers to create 2D graphics, charts, and animations using JavaScript APIs.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "Explain the difference between <canvas> and <svg>.",
      a: "Canvas is pixel-based and good for dynamic, game-like rendering, whereas SVG is vector-based and ideal for scalable, resolution-independent graphics.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are ARIA roles and why are they used?",
      a: "ARIA (Accessible Rich Internet Applications) roles provide additional context to screen readers, making dynamic web applications accessible to users with disabilities.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is lazy loading and how is it implemented?",
      a: "Lazy loading delays loading of non-critical content until it’s needed, improving performance. For example, <img src='photo.jpg' loading='lazy'> defers image loading.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is the difference between async and defer attributes in scripts?",
      a: "async downloads and executes scripts immediately, possibly before HTML parsing completes, while defer downloads during parsing and executes after HTML is parsed.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How can you optimize a page’s HTML for performance?",
      a: "Use minified HTML, compress images, leverage caching, preload critical assets, use defer for JS, and maintain a clean DOM hierarchy.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is the difference between <link> and <a>?",
      a: "<link> defines a relationship (e.g., linking to CSS), while <a> defines hyperlinks for navigation.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are HTML5 APIs and give some examples.",
      a: "HTML5 APIs extend functionality of the browser. Examples include Geolocation API, Web Storage API, Drag-and-Drop API, and Canvas API.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is a viewport meta tag?",
      a: "The viewport meta tag helps control layout on mobile browsers. Example: <meta name='viewport' content='width=device-width, initial-scale=1.0'> makes pages responsive.",
      level: "Advanced",
      frequency: "Common",
    },

    // 🧠 TECH LEAD (5+ Years)
    {
      q: "How would you design scalable HTML for a large application?",
      a: "Follow component-based design, semantic markup, consistent naming conventions, accessibility compliance, and modular templates. Keep structure separate from style and logic.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "Explain the browser rendering process for an HTML page.",
      a: "The browser parses HTML into a DOM, CSS into a CSSOM, merges them into a render tree, calculates layout, and paints the content to the screen.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How would you improve SEO using HTML?",
      a: "Use semantic structure, proper heading hierarchy, meta descriptions, structured data (schema.org), alt text, and canonical links.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What is progressive enhancement in web design?",
      a: "Progressive enhancement builds a basic HTML foundation first, then enhances with CSS and JS for modern browsers, ensuring universal accessibility.",
      level: "Lead",
      frequency: "Often",
    },
    {
      q: "What are microdata and schema.org?",
      a: "Microdata and schema.org define structured data that help search engines understand the content type and improve rich search results.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What are common HTML security practices?",
      a: "Escape user input, avoid inline JS, use Content Security Policy (CSP), validate inputs, and sanitize output to prevent XSS and injection attacks.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "Explain critical rendering path optimization.",
      a: "It’s the sequence of steps browsers take to convert HTML, CSS, and JS into pixels. Optimizing it reduces load time by minimizing render-blocking resources.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you test and validate HTML code?",
      a: "Use W3C HTML Validator, browser dev tools, and accessibility checkers like Lighthouse to ensure compliance and performance.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How can HTML contribute to accessibility?",
      a: "By using semantic elements, ARIA roles, alt text, proper heading order, keyboard navigability, and descriptive links for assistive tools.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you maintain and version control HTML templates in large projects?",
      a: "Use component libraries, consistent naming, modular structure, and version control tools like Git with code review processes.",
      level: "Lead",
      frequency: "Often",
    },
  ],
  CSS: [
    // 🌱 Basic (0–1 Years)
    {
      q: "What is CSS and why is it used?",
      a: "CSS (Cascading Style Sheets) defines how HTML elements are displayed on screen, paper, or other media. It controls layout, colors, fonts, and spacing — allowing separation of content (HTML) and design (CSS) for cleaner, maintainable code.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are the different ways to apply CSS to a web page?",
      a: "There are three ways: (1) Inline CSS – directly in the element using the style attribute, (2) Internal CSS – within a <style> tag in the <head>, and (3) External CSS – linking a .css file using <link> for reusable styling.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "Explain the concept of the Cascade in CSS.",
      a: "The 'Cascade' determines how conflicting CSS rules are resolved. It considers three factors: specificity, importance (!important), and source order. The last applicable rule with the highest specificity wins.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are CSS selectors?",
      a: "Selectors define which HTML elements are styled. Common selectors include element (p), class (.btn), id (#header), attribute ([type='text']), and pseudo-selectors like :hover or :first-child.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are pseudo-classes and pseudo-elements?",
      a: "Pseudo-classes target element states (e.g., :hover, :focus, :nth-child), while pseudo-elements style specific parts of elements (e.g., ::before, ::after). They enhance interactivity and design without extra markup.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "Explain the box model in CSS.",
      a: "Every element in CSS is represented as a rectangular box composed of content, padding, border, and margin. Understanding the box model is crucial for layout and spacing control.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the difference between relative, absolute, and fixed positioning?",
      a: "Relative positions an element relative to its normal position. Absolute positions relative to the nearest positioned ancestor. Fixed positions relative to the viewport, staying static on scroll.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How does z-index work?",
      a: "z-index controls the stack order of overlapping elements. Elements with higher z-index appear above those with lower values, but only applies to positioned elements (non-static).",
      level: "Basic",
      frequency: "Often",
    },
    {
      q: "What are the differences between display: none and visibility: hidden?",
      a: "display: none removes the element from the layout flow completely. visibility: hidden hides the element visually but preserves its layout space.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How can you reset browser default styles?",
      a: "Use CSS Reset (like Meyer Reset) or Normalize.css to create consistent styling across browsers by removing or normalizing user agent styles.",
      level: "Basic",
      frequency: "Common",
    },

    // ⚙️ Intermediate (1–3 Years)
    {
      q: "What is Flexbox and why is it used?",
      a: "Flexbox (Flexible Box Layout) provides an efficient way to align and distribute space among items in a container. It’s ideal for creating responsive, one-dimensional layouts (rows or columns) without using floats.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "Explain the difference between Flexbox and Grid layout.",
      a: "Flexbox is one-dimensional (row or column) and best for smaller UI components. Grid is two-dimensional, allowing control over both rows and columns for complex layouts like dashboards.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is the difference between rem and em units?",
      a: "em is relative to the font-size of the parent element, while rem is relative to the root (html) font-size. Using rem provides more predictable, scalable sizing across components.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are media queries in CSS?",
      a: "Media queries allow CSS to adapt styles based on device features such as screen size, orientation, and resolution. Commonly used for responsive design: `@media (max-width: 768px) { ... }`.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How do you implement responsive design without frameworks?",
      a: "Use fluid layouts (%, vw/vh units), flexible images (max-width: 100%), and media queries to adjust content for different screen sizes.",
      level: "Intermediate",
      frequency: "Often",
    },
    {
      q: "Explain the difference between inline, inline-block, and block display types.",
      a: "Inline elements don’t start a new line and ignore height/width. Inline-block behaves like inline but respects box dimensions. Block elements occupy full width and start on a new line.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are transitions in CSS?",
      a: "Transitions allow smooth changes of CSS property values over a given duration. Example: `transition: all 0.3s ease;` for hover effects or animations.",
      level: "Intermediate",
      frequency: "Often",
    },
    {
      q: "What is the difference between opacity and rgba() transparency?",
      a: "opacity affects the entire element including children, while rgba() only affects the background color, leaving child elements fully visible.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How do you center elements horizontally and vertically using Flexbox?",
      a: "Use `display: flex; justify-content: center; align-items: center;` on the container. This centers child elements perfectly in both directions.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are CSS variables and how do they help?",
      a: "CSS variables (custom properties) store reusable values. Example: `--main-color: #6200ea; color: var(--main-color);` They improve maintainability and theming flexibility.",
      level: "Intermediate",
      frequency: "Common",
    },

    // 🚀 Advanced (3–5 Years)
    {
      q: "What is CSS specificity and how is it calculated?",
      a: "Specificity determines which CSS rule is applied when multiple rules target the same element. Calculated as inline styles (highest), IDs, classes/attributes, and elements (lowest).",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "Explain the difference between absolute and fixed positioning in terms of scrolling.",
      a: "Absolute elements move with their container when scrolling, while fixed elements stay pinned to the viewport regardless of scroll.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How can you optimize CSS performance?",
      a: "Minimize CSS file size, combine files, remove unused styles, avoid deep selectors, use critical CSS, and load styles asynchronously.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is a stacking context in CSS?",
      a: "A stacking context is an element that groups layers together in the z-axis. It’s created by elements with properties like position, opacity < 1, or transform.",
      level: "Advanced",
      frequency: "Often",
    },
    {
      q: "What are preprocessors like SASS or LESS?",
      a: "CSS preprocessors add features like variables, mixins, and nesting. They compile into standard CSS and improve code reusability and maintainability.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "Explain how animations differ from transitions in CSS.",
      a: "Transitions occur when a property changes, while animations use `@keyframes` for continuous, multi-step motion without needing an event trigger.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How can you create a responsive grid without using frameworks?",
      a: "Use CSS Grid’s `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));` for automatic, flexible layouts that adapt to available space.",
      level: "Advanced",
      frequency: "Often",
    },
    {
      q: "What is the difference between transform and translate?",
      a: "translate() moves elements along x/y axes without affecting document flow, while transform is the parent function that can include rotate(), scale(), skew(), and translate().",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "Explain critical CSS and why it is important.",
      a: "Critical CSS is the minimal set of styles needed for above-the-fold content. It’s inlined to improve performance and reduce render-blocking.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are the advantages of using BEM methodology?",
      a: "BEM (Block, Element, Modifier) provides a naming convention for reusable, modular CSS. It prevents naming conflicts and simplifies maintenance in large projects.",
      level: "Advanced",
      frequency: "Often",
    },

    // 🧠 Lead / Expert (5+ Years)
    {
      q: "How would you architect CSS for a large-scale project?",
      a: "Adopt a scalable architecture using methodologies like BEM or SMACSS, component-based structure, consistent naming, and theming via CSS variables or design tokens.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you manage CSS in React or modern frameworks?",
      a: "Use CSS Modules, Styled Components, or Emotion for scoped styles. They prevent conflicts, enable dynamic theming, and integrate with JS logic.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What is the difference between CSS-in-JS and traditional CSS?",
      a: "CSS-in-JS couples styles with components, supports dynamic themes and runtime evaluation, whereas traditional CSS is global and static.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you ensure cross-browser compatibility in CSS?",
      a: "Use vendor prefixes (via PostCSS Autoprefixer), test on multiple browsers, and avoid experimental features without fallbacks.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What are design tokens in CSS architecture?",
      a: "Design tokens are reusable variables for colors, spacing, typography, etc., stored centrally to maintain visual consistency across projects.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you debug layout issues effectively?",
      a: "Use browser dev tools to inspect computed styles, toggle element states, visualize box models, and isolate conflicting rules systematically.",
      level: "Lead",
      frequency: "Often",
    },
    {
      q: "What is the difference between SSR and CSR styling approaches?",
      a: "In SSR (Server-Side Rendering), styles are rendered before content loads for faster paint, while CSR (Client-Side Rendering) applies styles post-JS execution.",
      level: "Lead",
      frequency: "Often",
    },
    {
      q: "How would you handle dark mode theming in CSS?",
      a: "Use CSS variables with `@media (prefers-color-scheme)` or toggle a `.dark` class that switches variables dynamically using JS or frameworks.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What are the key performance bottlenecks caused by heavy CSS?",
      a: "Excessive reflows, large unused stylesheets, and inefficient selectors can slow rendering. Audit using Lighthouse or Chrome DevTools Performance tab.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you ensure maintainability in a team working on large CSS codebases?",
      a: "Use naming conventions, component encapsulation, linting (stylelint), documentation, and enforce code reviews with style guidelines.",
      level: "Lead",
      frequency: "Common",
    },
  ],
  JavaScript: [
    // 🌱 Basic (0–1 Years)
    {
      q: "What is JavaScript and why is it used?",
      a: "JavaScript is a lightweight, interpreted programming language that enables dynamic and interactive content in web pages. It’s used for DOM manipulation, event handling, asynchronous communication, and building full-fledged web apps using frameworks like React or Node.js.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are the different data types in JavaScript?",
      a: "JavaScript has primitive types (String, Number, BigInt, Boolean, Undefined, Null, Symbol) and non-primitive types (Object, Array, Function). Understanding these helps prevent type-related bugs.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the difference between var, let, and const?",
      a: "var is function-scoped and allows redeclaration; let and const are block-scoped. const prevents reassignment, making it ideal for constants and immutable references.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "Explain the concept of hoisting in JavaScript.",
      a: "Hoisting moves declarations (not initializations) to the top of their scope. For example, variables declared with var and functions can be used before they’re defined.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are template literals?",
      a: "Template literals are strings enclosed by backticks (`) that support embedded expressions via ${...}. They’re used for multiline strings and dynamic content generation.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is type coercion in JavaScript?",
      a: "Type coercion is the automatic or implicit conversion of one data type to another. Example: '5' * 2 → 10 (string converted to number). Use strict equality (===) to avoid unintended conversions.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are truthy and falsy values in JavaScript?",
      a: "Falsy values are false, 0, '', null, undefined, and NaN. All other values are truthy and evaluate to true in conditionals.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the difference between == and ===?",
      a: "== checks for value equality after type coercion, whereas === checks for both value and type equality (strict comparison).",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is a function expression vs. a function declaration?",
      a: "Function declarations are hoisted and accessible before definition, while function expressions are not hoisted and are created during runtime.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the use of the typeof operator?",
      a: "typeof returns the data type of a variable or expression, e.g., typeof 'Hello' → 'string'. Useful for debugging and type checks.",
      level: "Basic",
      frequency: "Common",
    },

    // ⚙️ Intermediate (1–3 Years)
    {
      q: "What are closures in JavaScript?",
      a: "A closure gives a function access to its outer scope even after that scope has finished executing. It’s commonly used for data encapsulation, private variables, and factory functions.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are callback functions?",
      a: "A callback is a function passed as an argument to another function, executed after a task completes. They are essential for asynchronous programming but can lead to 'callback hell'.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are promises and why are they used?",
      a: "Promises handle asynchronous operations by representing a value that may be available now, later, or never. They simplify async code and reduce callback nesting.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is async/await in JavaScript?",
      a: "async/await syntax simplifies asynchronous code by making it look synchronous. async functions return promises, and await pauses execution until the promise resolves.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is the difference between null and undefined?",
      a: "undefined means a variable has been declared but not assigned a value. null is an intentional absence of value assigned explicitly by the developer.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is event bubbling and capturing?",
      a: "Event bubbling propagates events from the innermost element to the outermost. Capturing is the opposite. Developers can control propagation using stopPropagation().",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is the difference between shallow and deep copy in JavaScript?",
      a: "Shallow copy duplicates only the top-level properties, while deep copy duplicates nested objects as well. JSON.parse(JSON.stringify(obj)) or structuredClone() can create deep copies.",
      level: "Intermediate",
      frequency: "Often",
    },
    {
      q: "What are higher-order functions?",
      a: "Higher-order functions either take functions as arguments or return them as results. Examples: map(), filter(), and reduce(). They promote reusability and cleaner code.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What are arrow functions and how do they differ from regular functions?",
      a: "Arrow functions have a concise syntax and do not bind their own this, arguments, or super. They inherit these from the parent scope, making them ideal for callbacks.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "Explain destructuring in JavaScript.",
      a: "Destructuring allows extracting values from arrays or objects into variables. Example: `const {name, age} = person;` simplifies code readability.",
      level: "Intermediate",
      frequency: "Common",
    },

    // 🚀 Advanced (3–5 Years)
    {
      q: "What is the event loop in JavaScript?",
      a: "The event loop manages execution between the call stack and callback queue. It ensures non-blocking behavior by handling asynchronous callbacks efficiently.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "Explain the difference between synchronous and asynchronous programming.",
      a: "Synchronous code executes line-by-line, blocking further execution. Asynchronous code allows multiple operations to run concurrently via callbacks, promises, or async/await.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is the prototype chain in JavaScript?",
      a: "JavaScript uses prototypal inheritance where objects inherit from other objects via __proto__. This chain continues until reaching Object.prototype, which is the root.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is the difference between call(), apply(), and bind()?",
      a: "All three set the function’s this context. call() and apply() execute immediately, while bind() returns a new function. apply() takes arguments as an array.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "Explain how the this keyword works in JavaScript.",
      a: "this refers to the object that owns the current function. Its value depends on how the function is called — in global scope, it refers to window; in methods, to the object.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are modules in JavaScript?",
      a: "Modules allow code splitting into reusable files using export and import. This improves maintainability and prevents variable collisions.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are generators in JavaScript?",
      a: "Generators (function*) are functions that can pause and resume execution using yield. They’re used for lazy evaluation, async flows, and state machines.",
      level: "Advanced",
      frequency: "Often",
    },
    {
      q: "What are Map and Set objects?",
      a: "Map stores key-value pairs with unique keys of any type. Set stores unique values. Both offer better performance for frequent insertion/deletion compared to objects or arrays.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are WeakMap and WeakSet?",
      a: "WeakMap and WeakSet hold weak references to objects, preventing memory leaks as entries are garbage collected when not referenced elsewhere.",
      level: "Advanced",
      frequency: "Often",
    },
    {
      q: "What is currying in JavaScript?",
      a: "Currying transforms a function with multiple arguments into a series of functions each taking one argument. Example: f(a, b) → f(a)(b). Useful for functional composition.",
      level: "Advanced",
      frequency: "Common",
    },

    // 🧠 Lead / Expert (5+ Years)
    {
      q: "How would you design a scalable JavaScript architecture?",
      a: "Adopt modular structure, enforce SOLID principles, use dependency injection, and implement linting and testing frameworks. Code should be component-driven and environment-agnostic.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you optimize JavaScript performance?",
      a: "Avoid unnecessary DOM reflows, debounce expensive events, use async loading for scripts, lazy-load assets, and leverage requestIdleCallback for non-critical tasks.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "Explain memory management and garbage collection in JavaScript.",
      a: "JavaScript automatically frees memory via garbage collection, removing objects no longer referenced. Avoid memory leaks by clearing event listeners and intervals.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What are service workers and how do they work?",
      a: "Service workers act as network proxies in browsers, enabling offline caching and push notifications. They’re essential for Progressive Web Apps (PWAs).",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How does JavaScript handle concurrency?",
      a: "JavaScript is single-threaded but uses an event loop and Web APIs to simulate concurrency through asynchronous operations like promises and message queues.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What are design patterns used in JavaScript?",
      a: "Common patterns include Singleton, Factory, Observer, Module, and Prototype. They help organize reusable, maintainable codebases.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What is debouncing and throttling?",
      a: "Both control function execution rate. Debouncing delays execution until after a wait period, while throttling ensures execution at regular intervals. Useful in scroll or resize events.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How would you secure a JavaScript application?",
      a: "Validate inputs, sanitize user data, avoid eval(), use HTTPS, implement Content Security Policy (CSP), and escape dynamic content to prevent XSS or injection attacks.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "Explain immutability and its benefits in JavaScript.",
      a: "Immutability prevents objects from being changed after creation, reducing bugs in state management. Libraries like Immer or Redux follow this principle.",
      level: "Lead",
      frequency: "Often",
    },
    {
      q: "What are Web Workers and when should you use them?",
      a: "Web Workers run scripts in background threads, offloading heavy computations from the main thread to keep UI responsive.",
      level: "Lead",
      frequency: "Often",
    },
  ],

  OutputBased: [
    // 🌱 BASIC (0–1 years)
    {
      q: `console.log(typeof null);`,
      a: `"object" — because of a legacy bug in JavaScript’s typeof operator.`,
      level: "Basic",
    },
    {
      q: `let x; console.log(x);`,
      a: `"undefined" — variable is declared but not assigned any value.`,
      level: "Basic",
    },
    {
      q: `console.log(2 + "2");`,
      a: `"22" — number 2 is coerced into a string and concatenated.`,
      level: "Basic",
    },
    {
      q: `console.log(2 - "2");`,
      a: `0 — "2" is coerced to a number for subtraction.`,
      level: "Basic",
    },
    {
      q: `console.log([] == 0);`,
      a: `"true" — [] is coerced to "" → 0 → 0 == 0.`,
      level: "Basic",
    },
    {
      q: `console.log({} == {});`,
      a: `"false" — objects are compared by reference, not value.`,
      level: "Basic",
    },
    {
      q: `
  let a = [1, 2, 3];
  let b = a;
  b.push(4);
  console.log(a);
  `,
      a: `[1, 2, 3, 4] — arrays are reference types, both point to same memory.`,
      level: "Basic",
    },
    {
      q: `
  console.log(0.1 + 0.2 === 0.3);
  `,
      a: `"false" — floating-point precision causes result to be 0.30000000000000004.`,
      level: "Basic",
    },
    {
      q: `
  console.log(typeof NaN);
  `,
      a: `"number" — NaN (Not-a-Number) is of type number.`,
      level: "Basic",
    },
    {
      q: `
  console.log(Boolean("false"));
  `,
      a: `"true" — non-empty strings are truthy, even if content is 'false'.`,
      level: "Basic",
    },

    // ⚙️ INTERMEDIATE (1–3 years)
    {
      q: `
  console.log([] + []);
  `,
      a: `"" (empty string) — both arrays are coerced to strings before concatenation.`,
      level: "Intermediate",
    },
    {
      q: `
  console.log([] + {});
  console.log({} + []);
  `,
      a: `"{}" and "[object Object]" — the order of evaluation affects coercion behavior.`,
      level: "Intermediate",
    },
    {
      q: `
  let a = {x: 1};
  let b = a;
  a = null;
  console.log(b);
  `,
      a: `{x: 1} — b still references the original object.`,
      level: "Intermediate",
    },
    {
      q: `
  console.log(typeof (() => {}));
  `,
      a: `"function" — arrow functions are still of type function.`,
      level: "Intermediate",
    },
    {
      q: `
  let a = 10;
  (function() {
    console.log(a);
    var a = 5;
  })();
  `,
      a: `"undefined" — due to hoisting, var a is declared inside the function but not yet initialized.`,
      level: "Intermediate",
    },
    {
      q: `
  for(var i=0;i<3;i++){
    setTimeout(()=>console.log(i),1000);
  }
  `,
      a: `Logs: 3, 3, 3 — because var is function-scoped; all callbacks share the same i.`,
      level: "Intermediate",
    },
    {
      q: `
  for(let i=0;i<3;i++){
    setTimeout(()=>console.log(i),1000);
  }
  `,
      a: `Logs: 0, 1, 2 — because let is block-scoped; each iteration has its own i.`,
      level: "Intermediate",
    },
    {
      q: `
  console.log(+'5' + +'5');
  `,
      a: `10 — unary plus converts strings to numbers before addition.`,
      level: "Intermediate",
    },
    {
      q: `
  console.log([1,2,3] + [4,5,6]);
  `,
      a: `"1,2,34,5,6" — arrays are converted to strings and concatenated.`,
      level: "Intermediate",
    },
    {
      q: `
  console.log(('b' + 'a' + + 'a' + 'a').toLowerCase());
  `,
      a: `"banana" — +’a’ becomes NaN, string concatenation results in "baNaNa".`,
      level: "Intermediate",
    },

    // 🚀 ADVANCED (3–5 years)
    {
      q: `
  let obj = {a: 1, b: 2};
  let clone = {...obj};
  clone.a = 99;
  console.log(obj.a);
  `,
      a: `1 — spread operator creates a shallow copy, not reference link.`,
      level: "Advanced",
    },
    {
      q: `
  const obj = {a: 1};
  Object.freeze(obj);
  obj.a = 2;
  console.log(obj.a);
  `,
      a: `1 — Object.freeze prevents modifications to properties.`,
      level: "Advanced",
    },
    {
      q: `
  async function foo() {
    return 10;
  }
  console.log(foo());
  `,
      a: `Promise {<fulfilled>: 10} — async functions always return promises.`,
      level: "Advanced",
    },
    {
      q: `
  console.log([...'hello']);
  `,
      a: `['h', 'e', 'l', 'l', 'o'] — spread operator splits iterable strings.`,
      level: "Advanced",
    },
    {
      q: `
  console.log({} === {});
  `,
      a: `false — two object literals are never equal by reference.`,
      level: "Advanced",
    },
    {
      q: `
  let x = 10;
  let y = (x++, x + 5);
  console.log(y);
  `,
      a: `16 — comma operator returns the last evaluated expression.`,
      level: "Advanced",
    },
    {
      q: `
  console.log(typeof typeof 1);
  `,
      a: `"string" — typeof 1 returns 'number', typeof 'number' is 'string'.`,
      level: "Advanced",
    },
    {
      q: `
  console.log([1 < 2 < 3, 3 < 2 < 1]);
  `,
      a: `[true, true] — first: (1<2)=true → true<3 → 1<3 → true; second: (3<2)=false → 0<1 → true.`,
      level: "Advanced",
    },
    {
      q: `
  console.log('5' - - '2');
  `,
      a: `7 — unary negation turns second string to number, so 5 - (-2) = 7.`,
      level: "Advanced",
    },
    {
      q: `
  console.log(!!null, !!'', !!1);
  `,
      a: `false false true — double negation converts values to boolean.`,
      level: "Advanced",
    },

    // 🧠 LEAD / EXPERT (5+ years)
    {
      q: `
  function foo(a,b,a){
    console.log(a,b);
  }
  foo(1,2,3);
  `,
      a: `3 2 — duplicate parameter names, last 'a' overrides earlier values.`,
      level: "Lead",
    },
    {
      q: `
  const obj = {a: 1};
  const arr = [obj];
  obj.a = 10;
  arr.push(obj);
  console.log(arr.length);
  `,
      a: `2 — array stores the same reference twice, so length increases.`,
      level: "Lead",
    },
    {
      q: `
  console.log([] == ![]);
  `,
      a: `"true" — [] coerces to false → [] == false → "" == 0 → 0 == 0.`,
      level: "Lead",
    },
    {
      q: `
  console.log(Math.max() < Math.min());
  `,
      a: `"true" — Math.max() → -Infinity, Math.min() → Infinity.`,
      level: "Lead",
    },
    {
      q: `
  let a = 1;
  let b = a++ + ++a;
  console.log(b);
  `,
      a: `4 — a++ returns 1, then a=2; ++a increments to 3, sum = 1+3=4.`,
      level: "Lead",
    },
    {
      q: `
  const obj = {a: 1};
  Object.seal(obj);
  delete obj.a;
  console.log(obj.a);
  `,
      a: `1 — Object.seal prevents deletion of existing properties.`,
      level: "Lead",
    },
    {
      q: `
  let x = (function(y){ return typeof y; })();
  console.log(x);
  `,
      a: `"undefined" — no argument passed, so y is undefined.`,
      level: "Lead",
    },
    {
      q: `
  let a = [1, 2, 3];
  a[10] = 99;
  console.log(a.length);
  `,
      a: `11 — sparse array with empty slots.`,
      level: "Lead",
    },
    {
      q: `
  console.log(+true, +false);
  `,
      a: `1 0 — unary plus converts booleans to numbers.`,
      level: "Lead",
    },
    {
      q: `
  let x = !!"";
  console.log(x);
  `,
      a: `false — empty string is falsy.`,
      level: "Lead",
    },
  ],

  React: [
    // 🌱 BASIC (0–1 years)
    {
      q: "What is React and why is it used?",
      a: "React is an open-source JavaScript library developed by Meta for building fast, interactive, and component-based user interfaces. It efficiently updates and renders UI using a virtual DOM and promotes reusable, declarative components.",
      level: "Basic",
    },
    {
      q: "What is the Virtual DOM in React?",
      a: "The Virtual DOM is a lightweight copy of the real DOM kept in memory. React uses it to compare (diff) the new virtual tree with the previous one and applies only minimal real DOM updates — improving performance.",
      level: "Basic",
    },
    {
      q: "What are React components?",
      a: "Components are reusable building blocks of React UIs. They can be functional or class-based, receive input via props, and return JSX that defines what should appear on screen.",
      level: "Basic",
    },
    {
      q: "What is JSX?",
      a: "JSX (JavaScript XML) is a syntax extension that allows you to write HTML-like code inside JavaScript. It makes component structures more readable and gets transpiled into React.createElement() calls.",
      level: "Basic",
    },
    {
      q: "What are props in React?",
      a: "Props (short for properties) are read-only inputs passed from parent to child components. They enable data flow and component reusability but cannot be modified directly by child components.",
      level: "Basic",
    },
    {
      q: "What is state in React?",
      a: "State is an object that holds dynamic data affecting component behavior or rendering. State changes trigger UI re-renders. In functional components, useState hook manages it.",
      level: "Basic",
    },
    {
      q: "What are keys in React lists?",
      a: "Keys help React identify which list items have changed, been added, or removed. They must be unique among siblings and improve rendering efficiency during re-renders.",
      level: "Basic",
    },
    {
      q: "What is conditional rendering in React?",
      a: "Conditional rendering means showing UI elements only when certain conditions are true — typically done with ternary operators or logical && expressions within JSX.",
      level: "Basic",
    },
    {
      q: "What is React Fragment?",
      a: "A React Fragment (<></>) allows grouping multiple elements without adding extra DOM nodes, preventing unnecessary wrapper elements like <div>.",
      level: "Basic",
    },
    {
      q: "How do you handle events in React?",
      a: "Events are handled using camelCase syntax (e.g., onClick) and functions as event handlers. Unlike HTML, React events are wrapped in a SyntheticEvent for cross-browser consistency.",
      level: "Basic",
    },

    // ⚙️ INTERMEDIATE (1–3 years)
    {
      q: "What are React Hooks?",
      a: "Hooks are functions that let you use state and lifecycle features in functional components. Examples include useState, useEffect, useRef, useMemo, and useCallback. They simplify class-based logic.",
      level: "Intermediate",
    },
    {
      q: "Explain useEffect and its dependencies.",
      a: "useEffect runs side effects like fetching data or manipulating DOM. It runs after rendering. The dependency array controls when it re-runs — empty array means it runs once, variables trigger re-runs on change.",
      level: "Intermediate",
    },
    {
      q: "What is the difference between controlled and uncontrolled components?",
      a: "Controlled components have form values managed by React state, while uncontrolled ones rely on direct DOM access via refs. Controlled inputs are recommended for predictable state management.",
      level: "Intermediate",
    },
    {
      q: "What are React Refs?",
      a: "Refs provide direct access to DOM elements or React elements. Created via useRef() or createRef(), they are commonly used for focusing input fields, measuring DOM nodes, or storing mutable values.",
      level: "Intermediate",
    },
    {
      q: "What is Context API in React?",
      a: "The Context API enables global state management without prop drilling. It uses createContext() and useContext() to share data (like theme or user info) across the component tree.",
      level: "Intermediate",
    },
    {
      q: "What is prop drilling and how do you avoid it?",
      a: "Prop drilling occurs when data is passed through multiple intermediate components unnecessarily. You can avoid it using Context API, Redux, or global state libraries like Zustand or Recoil.",
      level: "Intermediate",
    },
    {
      q: "What are React Portals?",
      a: "Portals allow rendering children into a different part of the DOM outside their parent hierarchy — ideal for modals, tooltips, and dropdowns.",
      level: "Intermediate",
    },
    {
      q: "How does React handle forms?",
      a: "React handles forms via controlled inputs bound to state variables. Input value changes are captured using onChange handlers that update the corresponding state.",
      level: "Intermediate",
    },
    {
      q: "Explain useMemo and useCallback hooks.",
      a: "useMemo memoizes the result of an expensive calculation to avoid recomputation. useCallback memoizes a function definition to prevent re-creation on every render — optimizing performance.",
      level: "Intermediate",
    },
    {
      q: "What is React Router?",
      a: "React Router enables single-page application navigation without page reloads. It uses components like BrowserRouter, Routes, and Route to map paths to components dynamically.",
      level: "Intermediate",
    },

    // 🚀 ADVANCED (3–5 years)
    {
      q: "What is reconciliation in React?",
      a: "Reconciliation is React’s process of diffing the virtual DOM trees and efficiently updating only the changed parts of the real DOM instead of re-rendering the entire UI.",
      level: "Advanced",
    },
    {
      q: "How does React’s diffing algorithm work?",
      a: "React compares elements in the virtual DOM using heuristics. If the element type changes, React re-renders it; otherwise, it updates only changed attributes. Keys optimize list comparison.",
      level: "Advanced",
    },
    {
      q: "What are Higher Order Components (HOCs)?",
      a: "A HOC is a function that takes a component and returns an enhanced component, commonly used for cross-cutting concerns like authentication or logging. Example: withAuth(WrappedComponent).",
      level: "Advanced",
    },
    {
      q: "What is React.lazy and Suspense?",
      a: "React.lazy allows component-level code splitting by dynamically loading components. Suspense displays a fallback (like a loader) until the lazy component loads.",
      level: "Advanced",
    },
    {
      q: "What are Error Boundaries?",
      a: "Error boundaries are React components that catch JavaScript errors in their child components during rendering and show fallback UIs without crashing the app.",
      level: "Advanced",
    },
    {
      q: "What are render props?",
      a: "Render props is a pattern where a component’s children is a function that receives data and returns UI. It promotes code sharing between components.",
      level: "Advanced",
    },
    {
      q: "Explain the difference between stateful and stateless components.",
      a: "Stateful components manage internal data (using state or hooks), while stateless ones render based only on props. Functional components can now handle both via hooks.",
      level: "Advanced",
    },
    {
      q: "How do you optimize React app performance?",
      a: "Use memoization (React.memo, useMemo, useCallback), lazy loading, code splitting, proper key usage, and minimize unnecessary re-renders using shouldComponentUpdate or React.memo.",
      level: "Advanced",
    },
    {
      q: "Explain concurrent rendering in React 18.",
      a: "Concurrent rendering allows React to interrupt and pause renders for higher-priority updates, improving responsiveness using features like startTransition and useDeferredValue.",
      level: "Advanced",
    },
    {
      q: "What is hydration in React?",
      a: "Hydration is React’s process of attaching event listeners and React state to pre-rendered HTML markup (from SSR or SSG), enabling interactivity on the client side.",
      level: "Advanced",
    },

    // 🧠 LEAD / EXPERT (5+ years)
    {
      q: "What is Server-Side Rendering (SSR) in React?",
      a: "SSR renders React components to HTML on the server before sending it to the client, improving SEO and initial load performance. Frameworks like Next.js simplify SSR.",
      level: "Lead",
    },
    {
      q: "Explain static site generation (SSG) and incremental static regeneration (ISR).",
      a: "SSG pre-renders pages at build time, while ISR allows re-generating pages in the background at runtime without full rebuilds, combining static speed with dynamic updates.",
      level: "Lead",
    },
    {
      q: "What is React Fiber?",
      a: "React Fiber is a complete rewrite of React’s reconciliation algorithm introduced in React 16. It enables asynchronous rendering, pausing, and prioritization of updates for smoother UI.",
      level: "Lead",
    },
    {
      q: "What are Suspense boundaries and data fetching in React 18?",
      a: "Suspense boundaries let components wait for asynchronous data or resources. Combined with concurrent rendering, they improve perceived performance and UX.",
      level: "Lead",
    },
    {
      q: "How would you design a scalable React architecture for enterprise apps?",
      a: "Use feature-based folder structure, atomic design principles, code splitting, shared component libraries, consistent naming, and type-safe global state management (Redux Toolkit, Zustand, or Recoil).",
      level: "Lead",
    },
    {
      q: "How do you handle error tracking and logging in React?",
      a: "Integrate tools like Sentry or LogRocket to capture runtime errors. Use error boundaries for UI-level crashes and global handlers for unhandled rejections.",
      level: "Lead",
    },
    {
      q: "How do React 18 hooks like useTransition improve UX?",
      a: "useTransition helps differentiate urgent updates (like typing) from non-urgent ones (like filtering), making interfaces smoother by avoiding blocking renders.",
      level: "Lead",
    },
    {
      q: "Explain the difference between React.memo and useMemo.",
      a: "React.memo memoizes entire components to skip re-rendering, while useMemo memoizes specific computed values. They solve different optimization concerns.",
      level: "Lead",
    },
    {
      q: "What are some React anti-patterns you should avoid?",
      a: "Mutating state directly, excessive prop drilling, overusing context, ignoring dependency arrays, and rendering large lists without virtualization are common anti-patterns.",
      level: "Lead",
    },
    {
      q: "How would you migrate a large legacy React codebase?",
      a: "Start with incremental refactoring: introduce hooks gradually, remove deprecated lifecycles, use ESLint + TypeScript, modularize logic, and implement automated tests.",
      level: "Lead",
    },
  ],

  "Next.js": [
    // 🌱 BASIC (0–1 years)
    {
      q: "What is Next.js?",
      a: "Next.js is a React-based framework that provides server-side rendering (SSR), static site generation (SSG), and API routes. It enhances SEO, performance, and developer experience compared to plain React.",
      level: "Basic",
    },
    {
      q: "How is Next.js different from React?",
      a: "React is a frontend library for building UIs, while Next.js is a framework built on top of React that adds routing, SSR, SSG, API routes, and performance optimizations out of the box.",
      level: "Basic",
    },
    {
      q: "What are the main features of Next.js?",
      a: "Main features include server-side rendering, static site generation, incremental static regeneration, API routes, image optimization, and file-based routing.",
      level: "Basic",
    },
    {
      q: "What is file-based routing in Next.js?",
      a: "In Next.js, each file inside the 'pages' or 'app' directory automatically becomes a route. For example, 'pages/about.js' maps to '/about'. Dynamic routes use square brackets like '[id].js'.",
      level: "Basic",
    },
    {
      q: "What is the purpose of the App Router?",
      a: "Introduced in Next.js 13, the App Router (inside the /app directory) provides nested layouts, server components, streaming, and data fetching improvements for modern applications.",
      level: "Basic",
    },
    {
      q: "What is getStaticProps used for?",
      a: "getStaticProps allows pre-rendering a page at build time using fetched data. It’s used for static site generation (SSG), improving performance and SEO.",
      level: "Basic",
    },
    {
      q: "What is getServerSideProps used for?",
      a: "getServerSideProps runs on every request to render pages with server-side data. It’s useful for data that changes frequently or requires user context.",
      level: "Basic",
    },
    {
      q: "What is getStaticPaths used for?",
      a: "getStaticPaths is used with getStaticProps to generate dynamic routes during build time. It defines which paths to pre-render based on external data (like product IDs).",
      level: "Basic",
    },
    {
      q: "What is the difference between SSR and SSG?",
      a: "SSR renders the page on each request (dynamic content), while SSG pre-renders at build time (static content). SSR is slower but up-to-date; SSG is faster but static.",
      level: "Basic",
    },
    {
      q: "What are Next.js API routes?",
      a: "API routes let you create backend endpoints directly inside your Next.js app under 'pages/api'. Each file exports a request handler that can handle GET/POST requests.",
      level: "Basic",
    },

    // ⚙️ INTERMEDIATE (1–3 years)
    {
      q: "What is Incremental Static Regeneration (ISR)?",
      a: "ISR allows static pages to be regenerated in the background at runtime, keeping static content updated without rebuilding the entire site. You can set a 'revalidate' interval for re-generation.",
      level: "Intermediate",
    },
    {
      q: "What is server and client component in Next.js 13?",
      a: "Server components run on the server by default and don’t include client-side JavaScript, while client components (marked with 'use client') run in the browser and can use hooks like useState or useEffect.",
      level: "Intermediate",
    },
    {
      q: "Explain layout and page structure in App Router.",
      a: "Layouts in Next.js App Router define shared UI (like headers, sidebars) across nested routes. Each folder can have its own layout.js that wraps its pages for modular design.",
      level: "Intermediate",
    },
    {
      q: "How does Next.js handle image optimization?",
      a: "The Next/Image component optimizes images automatically by resizing, compressing, and lazy-loading them, improving performance without manual configuration.",
      level: "Intermediate",
    },
    {
      q: "What is dynamic import in Next.js?",
      a: "Dynamic import allows lazy loading components using next/dynamic. It helps reduce bundle size and improves page load speed by loading components only when needed.",
      level: "Intermediate",
    },
    {
      q: "What is Middleware in Next.js?",
      a: "Middleware lets you run code before a request is completed, allowing redirection, authentication, and rewriting of requests. It runs at the Edge and improves response time.",
      level: "Intermediate",
    },
    {
      q: "Explain environment variables in Next.js.",
      a: "Environment variables can be defined in .env.local, .env.development, or .env.production. Public ones must start with NEXT_PUBLIC_ to be accessible in the browser.",
      level: "Intermediate",
    },
    {
      q: "How does routing differ between 'pages' and 'app' directories?",
      a: "The 'pages' router is file-based and synchronous, while the 'app' router supports nested layouts, server components, and streaming for modern app architectures.",
      level: "Intermediate",
    },
    {
      q: "How to create dynamic routes in Next.js?",
      a: "Use square brackets inside the file name, e.g., 'pages/blog/[id].js'. You can fetch data based on params using getStaticPaths and getStaticProps or getServerSideProps.",
      level: "Intermediate",
    },
    {
      q: "How can you optimize performance in Next.js?",
      a: "Use static generation, image optimization, caching, code splitting, dynamic imports, and proper use of ISR and server components to minimize bundle size.",
      level: "Intermediate",
    },

    // 🚀 ADVANCED (3–5 years)
    {
      q: "What is the difference between static and dynamic rendering in App Router?",
      a: "Static rendering pre-renders pages at build time or ISR, while dynamic rendering executes at runtime (like SSR). You can control it using 'fetch' caching options and 'dynamic' config in Next.js 13.",
      level: "Advanced",
    },
    {
      q: "Explain caching in Next.js 13 data fetching.",
      a: "Next.js caches server fetch requests by default. You can configure caching using fetch options like 'cache: no-store' or 'next: { revalidate: 10 }' for ISR-like regeneration.",
      level: "Advanced",
    },
    {
      q: "What is edge rendering in Next.js?",
      a: "Edge rendering runs your app logic close to the user using Vercel’s Edge Network. It improves performance and latency for dynamic SSR or middleware operations.",
      level: "Advanced",
    },
    {
      q: "How does Next.js handle SEO optimization?",
      a: "Next.js supports meta tags, SSR, SSG, and dynamic head management with the next/head or metadata API for improved SEO and better search engine indexing.",
      level: "Advanced",
    },
    {
      q: "How to implement internationalization (i18n) in Next.js?",
      a: "You can use Next.js built-in i18n routing in next.config.js or libraries like next-intl or next-translate to manage multi-language routing and content.",
      level: "Advanced",
    },
    {
      q: "How can you secure API routes in Next.js?",
      a: "Use authentication tokens (JWT, NextAuth), validate requests on the server, use HTTPS, and add middleware for request validation and role-based access control.",
      level: "Advanced",
    },
    {
      q: "What is static export in Next.js?",
      a: "Static export allows building a fully static version of your site using 'next export', useful for hosting on static servers without Node.js backend.",
      level: "Advanced",
    },
    {
      q: "How does Next.js support TypeScript?",
      a: "Next.js has built-in TypeScript support with automatic configuration. Creating a tsconfig.json enables typing for components, pages, and APIs seamlessly.",
      level: "Advanced",
    },
    {
      q: "What is the difference between Client Components and Server Actions?",
      a: "Client Components run in the browser and can use interactivity, while Server Actions are functions executed on the server that can mutate data directly without exposing API routes.",
      level: "Advanced",
    },
    {
      q: "How do you handle authentication in Next.js?",
      a: "You can use NextAuth.js for OAuth-based logins, implement custom JWT authentication via API routes, or handle session management using middleware and cookies.",
      level: "Advanced",
    },

    // 🧠 LEAD / EXPERT (5+ years)
    {
      q: "Explain how rendering modes affect scalability in Next.js.",
      a: "Next.js offers multiple rendering modes (SSR, SSG, ISR, Edge) that can be strategically combined. SSR suits dynamic data, SSG suits static content, and ISR balances performance with freshness.",
      level: "Lead",
    },
    {
      q: "What are Server Actions in Next.js 14?",
      a: "Server Actions let you perform server-side logic (like database operations or form submissions) directly from client components without defining separate API routes, reducing boilerplate.",
      level: "Lead",
    },
    {
      q: "What is React Server Components (RSC) in Next.js?",
      a: "RSCs allow React components to render on the server, sending serialized results to the client. This reduces bundle size and enhances performance.",
      level: "Lead",
    },
    {
      q: "How would you design a scalable Next.js project?",
      a: "Use feature-based folder structure, implement shared UI components, leverage server components, add error boundaries, use global state management (Zustand, Redux Toolkit), and CI/CD pipelines.",
      level: "Lead",
    },
    {
      q: "How does Next.js handle streaming and suspense?",
      a: "Next.js 13 supports React 18 streaming and Suspense boundaries that allow partial page loading, improving perceived performance and UX.",
      level: "Lead",
    },
    {
      q: "Explain how ISR and Edge Functions can work together.",
      a: "ISR regenerates static content periodically, while Edge Functions can serve cached content quickly at the edge, enabling near-real-time global performance with low latency.",
      level: "Lead",
    },
    {
      q: "How can you implement micro-frontend architecture using Next.js?",
      a: "You can split large apps into independently deployable Next.js sub-apps integrated via Module Federation or custom routing gateways for modular scalability.",
      level: "Lead",
    },
    {
      q: "What is the role of Vercel in Next.js deployment?",
      a: "Vercel, the creator of Next.js, provides zero-config deployment with automatic builds, caching, ISR support, edge functions, and global CDN for optimized performance.",
      level: "Lead",
    },
    {
      q: "What are the best practices for optimizing large Next.js applications?",
      a: "Use server components, reduce JS bundle size, utilize ISR, implement caching layers, enable compression, lazy-load heavy components, and monitor performance via Web Vitals.",
      level: "Lead",
    },
    {
      q: "How would you migrate a large React app to Next.js?",
      a: "Migrate gradually by moving pages into Next.js routes, enabling SSR for critical pages, configuring API routes, and leveraging static generation for performance improvements.",
      level: "Lead",
    },
  ],

  "Node.js": [
    // 🌱 BASIC (0–1 years)
    {
      q: "What is Node.js?",
      a: "Node.js is a JavaScript runtime built on Chrome’s V8 engine that allows you to execute JavaScript code outside the browser. It enables building fast, scalable, server-side applications using an event-driven, non-blocking I/O model.",
      level: "Basic",
    },
    {
      q: "What is the V8 engine?",
      a: "V8 is Google’s open-source high-performance JavaScript engine written in C++. It compiles JavaScript into machine code directly, making Node.js applications fast and efficient.",
      level: "Basic",
    },
    {
      q: "What is the Event Loop in Node.js?",
      a: "The Event Loop is the core mechanism that handles asynchronous operations in Node.js. It continuously checks the call stack and callback queue to execute pending tasks, enabling non-blocking I/O operations.",
      level: "Basic",
    },
    {
      q: "Why is Node.js single-threaded?",
      a: "Node.js uses a single-threaded event loop to manage concurrent operations without creating multiple threads, which reduces memory usage and complexity while achieving high concurrency via asynchronous callbacks.",
      level: "Basic",
    },
    {
      q: "What are modules in Node.js?",
      a: "Modules are reusable blocks of code in Node.js. You can create custom modules using 'module.exports' and import them using 'require()'. Built-in modules include fs, http, path, and os.",
      level: "Basic",
    },
    {
      q: "Explain npm and its role.",
      a: "npm (Node Package Manager) is a tool that manages Node.js packages and dependencies. It allows you to install, update, and share open-source packages for your projects.",
      level: "Basic",
    },
    {
      q: "What are callbacks in Node.js?",
      a: "Callbacks are functions passed as arguments to other functions, executed after an asynchronous operation completes, allowing non-blocking behavior in Node.js.",
      level: "Basic",
    },
    {
      q: "What is a Promise in Node.js?",
      a: "Promises represent the eventual completion (or failure) of an asynchronous operation. They simplify async code by avoiding callback nesting and enabling chaining with '.then()' and '.catch()'.",
      level: "Basic",
    },
    {
      q: "What are Streams in Node.js?",
      a: "Streams are objects that let you read or write data continuously rather than loading it all at once. There are four types: Readable, Writable, Duplex, and Transform streams.",
      level: "Basic",
    },
    {
      q: "What is the difference between setTimeout() and process.nextTick()?",
      a: "setTimeout schedules a callback after a delay, while process.nextTick() queues a callback to run immediately after the current operation, before the event loop continues.",
      level: "Basic",
    },

    // ⚙️ INTERMEDIATE (1–3 years)
    {
      q: "Explain middleware in Node.js.",
      a: "Middleware functions are functions that execute during the request-response cycle. They can modify requests, run authentication, or handle errors before passing control to the next function.",
      level: "Intermediate",
    },
    {
      q: "What are the main advantages of Node.js?",
      a: "Node.js offers high performance with non-blocking I/O, real-time capabilities, scalability, and a large npm ecosystem, making it ideal for microservices and data-intensive apps.",
      level: "Intermediate",
    },
    {
      q: "What is Express.js and why is it popular?",
      a: "Express.js is a minimalist Node.js web framework that simplifies routing, middleware management, and request handling, making backend development faster and cleaner.",
      level: "Intermediate",
    },
    {
      q: "Explain the concept of non-blocking I/O in Node.js.",
      a: "Non-blocking I/O allows multiple operations to be performed simultaneously without waiting for each to finish. This is achieved via asynchronous callbacks and the event loop.",
      level: "Intermediate",
    },
    {
      q: "What is clustering in Node.js?",
      a: "Clustering allows Node.js to utilize multiple CPU cores by creating child processes (workers) that share the same server port, improving scalability and performance.",
      level: "Intermediate",
    },
    {
      q: "What is the difference between spawn() and fork() in Node.js?",
      a: "Both spawn and fork create child processes. spawn() is used for general processes, while fork() is specialized for spawning new Node.js instances with IPC (inter-process communication).",
      level: "Intermediate",
    },
    {
      q: "How do you handle errors in Node.js?",
      a: "Errors are handled using try/catch blocks for synchronous code and error-first callbacks or .catch() for Promises. Centralized error handling middleware is common in production apps.",
      level: "Intermediate",
    },
    {
      q: "Explain the purpose of process object in Node.js.",
      a: "The process object provides information and control over the current Node.js process. It includes environment variables, arguments, and methods to exit or send signals.",
      level: "Intermediate",
    },
    {
      q: "What is the difference between CommonJS and ES Modules?",
      a: "CommonJS uses 'require()' and 'module.exports', while ES Modules use 'import' and 'export'. Node.js now supports ES Modules natively with .mjs or package.json configuration.",
      level: "Intermediate",
    },
    {
      q: "How do you manage environment variables in Node.js?",
      a: "Use dotenv or process.env to load environment variables securely from a .env file. This helps separate configuration from code for better maintainability.",
      level: "Intermediate",
    },

    // 🚀 ADVANCED (3–5 years)
    {
      q: "What is the role of libuv in Node.js?",
      a: "libuv is a C library that powers Node.js’s event loop and handles asynchronous I/O operations like file system access and networking, making Node.js cross-platform.",
      level: "Advanced",
    },
    {
      q: "How does Node.js handle concurrency if it’s single-threaded?",
      a: "Node.js offloads I/O tasks to background threads via libuv’s thread pool and manages them asynchronously using callbacks or Promises, achieving concurrency efficiently.",
      level: "Advanced",
    },
    {
      q: "What are worker threads in Node.js?",
      a: "Worker threads allow running JavaScript in parallel threads, useful for CPU-intensive tasks that would otherwise block the event loop.",
      level: "Advanced",
    },
    {
      q: "What is event-driven programming?",
      a: "Event-driven programming uses events (like user input or network responses) to trigger specific functions (event handlers). Node.js’s architecture revolves around this model.",
      level: "Advanced",
    },
    {
      q: "What is the purpose of async/await?",
      a: "async/await syntax simplifies asynchronous code, making it look synchronous. 'await' pauses execution until a Promise resolves, improving code readability and error handling.",
      level: "Advanced",
    },
    {
      q: "Explain the architecture of Node.js.",
      a: "Node.js uses a single-threaded event loop architecture supported by a C++ thread pool. The V8 engine executes JavaScript, while libuv handles asynchronous I/O through event queues.",
      level: "Advanced",
    },
    {
      q: "What is a buffer in Node.js?",
      a: "Buffers are temporary memory allocations used to store raw binary data. They are essential for handling files, streams, and network packets efficiently.",
      level: "Advanced",
    },
    {
      q: "What is the difference between synchronous and asynchronous programming in Node.js?",
      a: "Synchronous code blocks execution until completion, while asynchronous code allows other operations to continue, improving scalability and responsiveness.",
      level: "Advanced",
    },
    {
      q: "What is the use of the 'cluster' module in Node.js?",
      a: "The cluster module allows creating multiple child processes that share the same server port, leveraging multi-core systems for better throughput.",
      level: "Advanced",
    },
    {
      q: "How can you improve Node.js application performance?",
      a: "Use caching (Redis), clustering, async programming, load balancing, efficient database queries, and monitoring tools like PM2 or New Relic.",
      level: "Advanced",
    },

    // 🧠 LEAD (5+ years)
    {
      q: "How would you design a scalable microservices architecture with Node.js?",
      a: "Use a microservices approach with each service handling a single responsibility, communicate via message queues (Kafka, RabbitMQ), and manage with API Gateway and service discovery.",
      level: "Lead",
    },
    {
      q: "What is the role of message queues in Node.js systems?",
      a: "Message queues like RabbitMQ or Kafka decouple services, improve scalability, and handle asynchronous communication between distributed components.",
      level: "Lead",
    },
    {
      q: "How can you secure a Node.js application?",
      a: "Implement input validation, use HTTPS, sanitize data, manage secrets securely, apply JWT authentication, enable Helmet.js, and regularly update dependencies.",
      level: "Lead",
    },
    {
      q: "Explain the difference between vertical and horizontal scaling in Node.js.",
      a: "Vertical scaling adds more resources (CPU/RAM) to a single instance; horizontal scaling adds more instances (via clustering or containers) to distribute the load.",
      level: "Lead",
    },
    {
      q: "How do you monitor Node.js applications in production?",
      a: "Use tools like PM2, New Relic, Datadog, or OpenTelemetry to track memory, CPU, and event loop delays. Implement structured logging and health checks.",
      level: "Lead",
    },
    {
      q: "What are best practices for Node.js project structure?",
      a: "Follow MVC or feature-based architecture, separate routes/controllers/services, handle async errors globally, and use environment-based configurations.",
      level: "Lead",
    },
    {
      q: "What are Node.js Streams used for in microservices?",
      a: "Streams handle real-time data pipelines efficiently, allowing data to flow between microservices without buffering entire payloads into memory.",
      level: "Lead",
    },
    {
      q: "What is load balancing and how do you apply it to Node.js?",
      a: "Load balancing distributes traffic across multiple servers or processes to prevent overload. Tools like Nginx, HAProxy, or PM2 cluster mode are commonly used.",
      level: "Lead",
    },
    {
      q: "How do you handle rate limiting in Node.js APIs?",
      a: "Use libraries like express-rate-limit or middleware to restrict excessive requests per IP, preventing abuse and improving performance.",
      level: "Lead",
    },
    {
      q: "What’s your approach to designing Node.js for high availability?",
      a: "Implement clustering, graceful shutdowns, retry logic, health checks, and use container orchestration (Kubernetes, Docker Swarm) for fault tolerance.",
      level: "Lead",
    },
  ],

  "Express.js": [
    // ✅ BASIC (1–10)
    {
      q: "What is Express.js and why is it used?",
      a: "Express.js is a minimal and flexible Node.js web framework used to build web applications and APIs. It simplifies server creation by providing robust features for routing, middleware, and HTTP handling.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are the core features of Express?",
      a: "Core features include middleware support, routing, template engine integration, error handling, and serving static files. These features make Express a full-featured web framework on top of Node.js.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How do you install and create an Express app?",
      a: "Install Express using npm (`npm install express`) and create a basic server: `const express = require('express'); const app = express(); app.listen(3000);`. You can then define routes with `app.get()` or `app.post()`.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is middleware in Express?",
      a: "Middleware are functions that execute during the request-response cycle. They have access to the request and response objects and can modify them, end the request, or call the next middleware using `next()`.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are the types of middleware in Express?",
      a: "Types include application-level, router-level, built-in (like `express.json()`), error-handling, and third-party middleware (like `cors`, `helmet`, etc.).",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How do you serve static files in Express?",
      a: "Use the built-in middleware `express.static()`. Example: `app.use(express.static('public'))` serves files like images or CSS from the `public` directory.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the role of app.listen()?",
      a: "`app.listen()` starts the Express server and listens for incoming HTTP requests on the specified port. Example: `app.listen(3000, () => console.log('Server running'))`.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are route parameters in Express?",
      a: "Route parameters capture values from URLs. Example: `app.get('/user/:id', (req, res) => res.send(req.params.id))` captures `id` from `/user/123`.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How do you handle JSON data in Express?",
      a: "Use `express.json()` middleware to parse JSON payloads: `app.use(express.json())`. Then, access the data from `req.body` in POST requests.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is the difference between app.use() and app.get()?",
      a: "`app.use()` mounts middleware functions, while `app.get()` defines route handlers for specific HTTP GET requests.",
      level: "Basic",
      frequency: "Sometimes",
    },

    // ✅ INTERMEDIATE (11–20)
    {
      q: "How do you handle errors in Express?",
      a: "Use a special error-handling middleware with four parameters: `(err, req, res, next)`. Example: `app.use((err, req, res, next) => res.status(500).send(err.message));`.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "Explain the difference between res.send() and res.json().",
      a: "`res.send()` sends any type of response (string, object, buffer), while `res.json()` automatically serializes objects into JSON and sets the appropriate headers.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How do you create modular routes in Express?",
      a: "Use the `express.Router()` module to define routes in separate files and then mount them with `app.use('/api', router)`. This improves structure and maintainability.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is CORS and how do you enable it in Express?",
      a: "CORS (Cross-Origin Resource Sharing) controls which domains can access your API. Use the `cors` package: `app.use(require('cors')())`.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How do you use environment variables in Express?",
      a: "Use the `dotenv` package to load environment variables from a `.env` file: `require('dotenv').config(); process.env.PORT`.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How do you handle file uploads in Express?",
      a: "Use middleware like `multer`. Example: `const upload = multer({ dest: 'uploads/' }); app.post('/upload', upload.single('file'), (req, res) => res.send('Uploaded'));`",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How do you implement authentication in Express?",
      a: "Use JWT-based authentication or session-based methods with middleware like `passport.js` or `jsonwebtoken`. Protect routes with token verification middleware.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is app.set() used for?",
      a: "`app.set()` stores app-wide settings or variables. Example: `app.set('view engine', 'ejs')`.",
      level: "Intermediate",
      frequency: "Sometimes",
    },
    {
      q: "How can you log requests in Express?",
      a: "Use the `morgan` package: `const morgan = require('morgan'); app.use(morgan('dev'));` It logs request method, status code, and response time.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "Explain request lifecycle in Express.",
      a: "A request passes through middleware functions in order, matches a route handler, and returns a response. If no route matches, a 404 handler runs.",
      level: "Intermediate",
      frequency: "Sometimes",
    },

    // ✅ ADVANCED (21–30)
    {
      q: "How do you secure an Express application?",
      a: "Use security middlewares like `helmet`, sanitize input, validate user data, use HTTPS, and handle authentication securely with tokens.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How can you improve performance in Express?",
      a: "Enable compression using `compression` middleware, implement caching (Redis), optimize database queries, and reduce middleware overhead.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How do you handle async errors in Express routes?",
      a: "Wrap async route handlers with try-catch blocks or use utility libraries like `express-async-errors` to automatically catch rejected promises.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is the difference between cluster and worker threads in Node.js?",
      a: "Clustering creates multiple Node.js processes to handle concurrent requests, while worker threads allow parallelism within a single process.",
      level: "Advanced",
      frequency: "Sometimes",
    },
    {
      q: "How do you handle rate limiting in Express?",
      a: "Use `express-rate-limit` to prevent abuse: `app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));`",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How can you handle sessions in Express?",
      a: "Use `express-session` middleware to store session data. Combine it with store options like Redis or MongoDB for persistence.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How do you organize large Express projects?",
      a: "Use a modular folder structure with separate folders for routes, controllers, services, and middlewares. Follow MVC or Clean Architecture patterns.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are template engines in Express?",
      a: "Template engines like EJS, Handlebars, or Pug allow you to generate HTML dynamically from templates. Configure with `app.set('view engine', 'ejs')`.",
      level: "Advanced",
      frequency: "Sometimes",
    },
    {
      q: "How do you integrate databases with Express?",
      a: "Use ORMs like Sequelize or Mongoose, or query builders like Knex.js. Connect to databases in a separate module and import into your app.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "Explain difference between app.use() and router.use()?",
      a: "`app.use()` mounts middleware globally, while `router.use()` applies it only to specific route groups or modules.",
      level: "Advanced",
      frequency: "Sometimes",
    },

    // ✅ LEAD / ARCHITECTURE (31–40)
    {
      q: "How do you design a scalable Express.js API architecture?",
      a: "Use layered architecture — routes → controllers → services → database. Implement caching, rate limiting, proper error handling, and modular code structure.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What is the difference between monolithic and microservice Express architecture?",
      a: "A monolith runs all features in one process, while microservices divide the system into smaller services communicating via APIs or queues. Express supports both designs.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you handle centralized error and logging?",
      a: "Create a centralized error handler and logger (like Winston). Capture exceptions, log them, and send structured JSON error responses.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you deploy an Express app to production?",
      a: "Use PM2 or Docker for process management, serve via Nginx or reverse proxy, and set environment variables for configuration.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you handle API versioning in Express?",
      a: "Organize routes like `/api/v1/users` and `/api/v2/users`, or handle versioning logic dynamically in middleware for backward compatibility.",
      level: "Lead",
      frequency: "Sometimes",
    },
    {
      q: "How do you implement caching in Express?",
      a: "Use Redis or memory caching to store frequently accessed data. Apply caching middleware or logic in controllers for performance gains.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What are some best practices for Express apps?",
      a: "Use environment variables, input validation, modular code, centralized logging, async/await, and secure headers with Helmet.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How would you test an Express API?",
      a: "Use testing frameworks like Jest or Mocha with Supertest to test endpoints. Example: `request(app).get('/api/users').expect(200)`.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you implement graceful shutdown in Express?",
      a: "Handle SIGTERM signals to close connections cleanly: `process.on('SIGTERM', () => server.close(() => process.exit(0)));`",
      level: "Lead",
      frequency: "Sometimes",
    },
    {
      q: "How do you monitor and log performance of an Express app?",
      a: "Use APM tools like New Relic or Elastic APM, and track metrics (response times, errors) via logging libraries or dashboards.",
      level: "Lead",
      frequency: "Sometimes",
    },
  ],
  MongoDB: [
    // ✅ BASIC (1–10)
    {
      q: "What is MongoDB and why is it used?",
      a: "MongoDB is a NoSQL document database that stores data in flexible, JSON-like BSON documents. It is schema-less, scalable, and suitable for modern web apps requiring fast, unstructured data handling.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is a collection in MongoDB?",
      a: "A collection is a group of MongoDB documents, similar to a table in relational databases. Collections do not enforce a schema, allowing documents with different structures.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What is a document in MongoDB?",
      a: "A document is a record in MongoDB stored in BSON format (Binary JSON). It contains key-value pairs and can embed arrays or nested documents.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "Difference between MongoDB and SQL databases?",
      a: "MongoDB is schema-less and stores data as documents, while SQL databases use fixed schemas and tables. MongoDB scales horizontally more easily and is suited for unstructured data.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How do you create and show a database in MongoDB?",
      a: "Use `use dbName` to switch/create a database, `db.createCollection('users')` to create a collection, and `show dbs` to list databases.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "Explain ObjectId in MongoDB.",
      a: "ObjectId is a 12-byte unique identifier automatically generated for each document. It includes a timestamp, machine ID, process ID, and counter.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How do you insert data in MongoDB?",
      a: "Use `db.collection.insertOne()` or `db.collection.insertMany()` to insert documents. Example: `db.users.insertOne({ name: 'Vikas', age: 25 })`.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How do you update and delete documents?",
      a: "Use `updateOne()`, `updateMany()`, and `deleteOne()` or `deleteMany()` methods with filter criteria. Example: `db.users.updateOne({name:'Vikas'},{$set:{age:26}})`.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "How do you query data in MongoDB?",
      a: "Use `find()` or `findOne()` with query filters. Example: `db.users.find({age:{$gt:20}})` returns users with age greater than 20.",
      level: "Basic",
      frequency: "Common",
    },
    {
      q: "What are data types in MongoDB?",
      a: "Common BSON types include String, Number, Boolean, Array, Object, Date, ObjectId, and Null.",
      level: "Basic",
      frequency: "Common",
    },

    // ✅ INTERMEDIATE (11–20)
    {
      q: "What are indexes in MongoDB?",
      a: "Indexes improve query performance by storing sorted references to fields. MongoDB supports single field, compound, text, and geospatial indexes.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is an aggregation pipeline?",
      a: "The aggregation pipeline processes data in stages like `$match`, `$group`, `$project`, and `$sort` for analytics and transformations.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "Difference between find() and aggregate()?",
      a: "`find()` retrieves documents matching filters, while `aggregate()` allows data transformations and computations like sum, average, or grouping.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is schema design in MongoDB?",
      a: "MongoDB schema design depends on access patterns. Use embedding for one-to-few and referencing for one-to-many relationships to balance performance and flexibility.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is sharding?",
      a: "Sharding distributes data across multiple servers for horizontal scaling. Each shard holds part of the dataset, managed by a shard key.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "Explain replication in MongoDB.",
      a: "Replication creates redundant copies of data using replica sets — one primary node for writes and multiple secondaries for read and backup.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is a replica set?",
      a: "A replica set is a group of MongoDB servers maintaining the same dataset for redundancy and failover.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How do you create an index in MongoDB?",
      a: "Use `db.collection.createIndex({ fieldName: 1 })` for ascending index or `-1` for descending.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "What is the purpose of $lookup?",
      a: "`$lookup` performs left outer joins between collections, allowing relational-style queries in MongoDB aggregations.",
      level: "Intermediate",
      frequency: "Common",
    },
    {
      q: "How do you back up and restore MongoDB data?",
      a: "Use `mongodump` to back up and `mongorestore` to restore. Example: `mongodump --db mydb --out /backup/`.",
      level: "Intermediate",
      frequency: "Sometimes",
    },

    // ✅ ADVANCED (21–30)
    {
      q: "How do you handle transactions in MongoDB?",
      a: "MongoDB supports ACID transactions for multi-document operations. Use sessions with `startTransaction()` and `commitTransaction()`.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are capped collections?",
      a: "Capped collections are fixed-size collections that automatically overwrite the oldest data when full. They’re useful for logs and caching.",
      level: "Advanced",
      frequency: "Sometimes",
    },
    {
      q: "What is the difference between embedded and referenced documents?",
      a: "Embedded documents store related data inside a document, while referenced uses ObjectId links. Embedding offers performance; referencing provides flexibility.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How do you optimize query performance?",
      a: "Use proper indexes, projections, aggregation stages, and avoid `$where`. Analyze queries with `explain()`.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are change streams?",
      a: "Change streams let applications listen to real-time changes in collections or databases without polling.",
      level: "Advanced",
      frequency: "Sometimes",
    },
    {
      q: "How do you secure MongoDB?",
      a: "Enable authentication, use roles-based access control (RBAC), enforce TLS, and restrict network exposure via firewalls.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "How does MongoDB handle large-scale data?",
      a: "MongoDB handles large-scale data through sharding, replication, and horizontal scaling with automatic load balancing.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are aggregation operators?",
      a: "Operators like `$sum`, `$avg`, `$min`, `$max`, `$count`, `$concat`, and `$toUpper` are used in aggregation pipelines for transformations.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What is the difference between MongoDB and Mongoose?",
      a: "MongoDB is the database itself; Mongoose is an ODM for Node.js that enforces schemas, validation, and models for structured data handling.",
      level: "Advanced",
      frequency: "Common",
    },
    {
      q: "What are MongoDB Atlas and Compass?",
      a: "Atlas is MongoDB’s cloud-hosted service with automated scaling and backup, while Compass is a GUI tool for exploring and managing data.",
      level: "Advanced",
      frequency: "Common",
    },

    // ✅ LEAD (31–40)
    {
      q: "How do you design a scalable MongoDB architecture?",
      a: "Use sharding for scalability, replication for fault tolerance, connection pooling, proper indexing, and data modeling optimized for query patterns.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you monitor MongoDB performance?",
      a: "Use MongoDB Atlas metrics, `db.serverStatus()`, or tools like Prometheus and Grafana to track slow queries, connections, and memory usage.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What is horizontal vs vertical scaling in MongoDB?",
      a: "Vertical scaling adds more resources (CPU/RAM) to a single server, while horizontal scaling adds more servers (shards). MongoDB supports horizontal scaling natively.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you handle backups and disaster recovery?",
      a: "Schedule automated backups, replicate data, and test restore procedures. Use Atlas Backup for cloud setups or `mongodump` for manual.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "What are the limitations of MongoDB?",
      a: "Limitations include lack of strong transactions (before v4.0), memory overhead for indexes, and less performance for complex joins.",
      level: "Lead",
      frequency: "Sometimes",
    },
    {
      q: "How do you design data for high availability?",
      a: "Use replica sets across multiple availability zones with heartbeat detection and automatic failover for uptime.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "How do you perform schema migration?",
      a: "Use Mongoose migration scripts, versioned models, or tools like Mongo-Migrate to update existing data structures.",
      level: "Lead",
      frequency: "Sometimes",
    },
    {
      q: "What are TTL indexes?",
      a: "TTL (Time-To-Live) indexes automatically delete documents after a certain time, useful for session data or logs.",
      level: "Lead",
      frequency: "Sometimes",
    },
    {
      q: "What are aggregation pipelines best practices?",
      a: "Push filters early, limit documents, project only needed fields, and use `$facet` carefully for efficient performance.",
      level: "Lead",
      frequency: "Common",
    },
    {
      q: "Explain how MongoDB achieves eventual consistency.",
      a: "In replica sets, secondary nodes asynchronously replicate from primary, which may lead to temporary inconsistencies — known as eventual consistency.",
      level: "Lead",
      frequency: "Sometimes",
    },
  ],
  "System Design": [
    {
      q: "What is System Design?",
      a: "System design is the process of defining the architecture, components, modules, data flow, and interfaces of a system to meet specific functional and non-functional requirements. It focuses on scalability, performance, reliability, and maintainability.",
      level: "Basic",
    },
    {
      q: "Explain the difference between High-Level Design (HLD) and Low-Level Design (LLD).",
      a: "High-Level Design defines system architecture, components, and interactions between modules (the 'big picture'), while Low-Level Design defines internal logic, class diagrams, APIs, and detailed algorithms of individual components.",
      level: "Basic",
    },
    {
      q: "What are Non-Functional Requirements (NFRs)?",
      a: "Non-Functional Requirements define system quality attributes such as performance, scalability, availability, security, and maintainability. They ensure the system performs well beyond just meeting functional goals.",
      level: "Basic",
    },
    {
      q: "Explain what Scalability means in System Design.",
      a: "Scalability refers to a system’s ability to handle increasing load without performance degradation. It can be achieved through vertical scaling (adding resources to a single machine) or horizontal scaling (adding more machines).",
      level: "Intermediate",
    },
    {
      q: "What is Load Balancing?",
      a: "Load balancing distributes network traffic or requests evenly across multiple servers to ensure no single server becomes a bottleneck. Common strategies include Round Robin, Least Connections, and IP Hash.",
      level: "Intermediate",
    },
    {
      q: "What is Caching and why is it important?",
      a: "Caching stores frequently accessed data in fast storage (RAM or CDN) to reduce latency and database load. Common caching layers include browser cache, CDN, application cache (Redis, Memcached), and database query cache.",
      level: "Intermediate",
    },
    {
      q: "Explain Microservices Architecture.",
      a: "Microservices architecture structures an application as a collection of small, independent services that communicate through APIs. Each service owns its data and can be deployed, scaled, and updated independently.",
      level: "Intermediate",
    },
    {
      q: "What is a Message Queue and when to use it?",
      a: "A message queue (like Kafka or RabbitMQ) enables asynchronous communication between services. It helps decouple systems, manage spikes in load, and improve reliability by ensuring tasks are processed eventually.",
      level: "Intermediate",
    },
    {
      q: "How would you design a URL shortener like bit.ly?",
      a: "Use a hash-based ID generator to map long URLs to short unique keys. Store mappings in a database with read-heavy optimization (e.g., Redis caching). Add analytics, rate limiting, and database sharding for scale.",
      level: "Advanced",
    },
    {
      q: "How would you design a Chat Application?",
      a: "Use WebSockets for real-time messaging, store messages in a database (MongoDB or Cassandra), use Redis for message queueing, and design event-driven architecture for scalability and fault tolerance.",
      level: "Advanced",
    },
    {
      q: "How would you design a Social Media Platform?",
      a: "Use microservices for posts, users, and notifications. Implement CDN for static content, use caching (Redis), employ database sharding for scalability, and design a pub/sub system for real-time feeds.",
      level: "Advanced",
    },
    {
      q: "Explain CAP Theorem.",
      a: "CAP Theorem states that in a distributed system, you can only achieve two of the three: Consistency, Availability, and Partition Tolerance. For example, MongoDB prioritizes availability (AP), while SQL databases often focus on consistency (CP).",
      level: "Advanced",
    },
    {
      q: "What is Database Sharding?",
      a: "Database sharding splits data into smaller chunks (shards) stored across multiple servers. It improves performance and scalability but increases complexity in query routing and data consistency.",
      level: "Advanced",
    },
    {
      q: "What is CDN and how does it improve performance?",
      a: "A CDN (Content Delivery Network) caches static content (images, CSS, JS) across global edge servers. Users access data from the nearest node, reducing latency and improving load times.",
      level: "Intermediate",
    },
    {
      q: "Explain Event-Driven Architecture.",
      a: "Event-driven architecture uses events (changes in state) to trigger actions asynchronously. It helps in decoupling services and improving scalability in large distributed systems.",
      level: "Intermediate",
    },
    {
      q: "What are some common design bottlenecks and how can they be resolved?",
      a: "Common bottlenecks include slow database queries (resolved with indexing/caching), unbalanced load (use load balancers), and I/O blocking (use asynchronous architecture).",
      level: "Advanced",
    },
    {
      q: "How would you ensure fault tolerance in a system?",
      a: "Use replication, health checks, retries, circuit breakers, and fallback strategies. Implement monitoring tools like Prometheus and centralized logging for recovery visibility.",
      level: "Advanced",
    },
    {
      q: "Explain difference between Monolithic and Microservices architecture.",
      a: "Monolithic architecture keeps all functionality in one codebase, making it simple but hard to scale. Microservices split the system into independent deployable components that communicate over APIs.",
      level: "Intermediate",
    },
    {
      q: "How would you design an e-commerce system like Amazon?",
      a: "Use microservices for products, cart, payments, and users. Implement caching (Redis), search engine (Elasticsearch), database sharding, load balancing, and asynchronous order processing with message queues.",
      level: "Advanced",
    },
  ],

  DevOps: [
    {
      q: "What is DevOps?",
      a: "DevOps is a set of practices that combine software development (Dev) and IT operations (Ops). It aims to shorten the development lifecycle, improve deployment frequency, and ensure reliable releases through automation and collaboration.",
      level: "Basic",
    },
    {
      q: "Explain CI/CD in DevOps.",
      a: "CI/CD stands for Continuous Integration and Continuous Deployment. CI automates code testing and integration, while CD automates deployment to staging or production environments, ensuring faster and more reliable delivery.",
      level: "Intermediate",
    },
    {
      q: "What is Docker and why is it used?",
      a: "Docker is a containerization platform that packages applications with their dependencies into containers, ensuring consistency across environments and simplifying deployment.",
      level: "Intermediate",
    },
    {
      q: "What is Kubernetes?",
      a: "Kubernetes (K8s) is a container orchestration tool that automates deployment, scaling, and management of containerized applications. It supports self-healing, rolling updates, and load balancing.",
      level: "Intermediate",
    },
    {
      q: "Design a basic DevOps pipeline.",
      a: "A DevOps pipeline includes code versioning (Git), CI/CD automation (Jenkins, GitHub Actions), containerization (Docker), orchestration (Kubernetes), and monitoring (Prometheus, Grafana).",
      level: "Advanced",
    },
  ],
};
