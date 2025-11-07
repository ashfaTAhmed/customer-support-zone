
### Readme:

# Q1. What is JSX, and why is it used?

# Ans -

JSX stands for JavaScript XML. It allows us to write HTML code directly inside JavaScript.
It makes code more readable.

# Q2. What is the difference between State and Props?

# Ans -

State is used to store data that can change within a component

Props are used to  pass data from one  component to a another component.

# Q3. What is the useState hook, and how does it work?

# Ans -

UseState is used to manage state in components.It have two options variable which is used for set current value and fucntion.for example :
const [count, setCount] = useState(0);
here count is the current value and setCount is the function which update the current value

# Q4. How can you share state between components in React?

# Ans -

To share component in  react we store that data in their nearest parent component and pass it to them as props.

# Q5. How is event handling done in React?

# Ans -

For handle React we use event handler attributes  onClick  to elements . We write a function and assign it to these handlers, which executes when the event happens.
