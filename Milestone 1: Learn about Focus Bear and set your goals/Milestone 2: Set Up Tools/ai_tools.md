# Reflection 


# Experimenting with AI 

## Code generation Example:

**Prompt:** Generate a reusable React button component using TypeScript.

**Generated code:**

```tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

const Button = ({ label, onClick, disabled = false }: ButtonProps) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
};

export default Button;
```


## Which AI tools did you try?
I chose chatGPT as my AI assistant as I'm familar with its use during my software engineering studies. It has helped me with debugging and understanding difficult programming concepts. I've also used it to make my code more efficient by exploring different coding approaches to further develop my program's functionality.


## What worked well? What didn’t?

What worked well was generating code snippets and providing good explanations of how they work. It also helped with identifying potential causes of errors and supplying alternative approaches for it. It also helped me with understanding unfamiliar programming concepts with practical examples. What didn't work well was that it could make incorrect assumptions about the existing codebase when insufficent context Furthermore, some generated solutions were overly complicated or inefficient for implementation and I sometimes became over-reliant on using AI for my work, which resulted in misunderstanding some parts of my code, leading to more issues.


## When do you think AI is most useful for coding?
I think AI is most useful when it is used as a tool to explore different coding approaches and generated boilerplate code. I think AI should be avoided when working with sensitive information or software that directly affects the security of data. I believe that as a developer, it's important to test and review AI generated code to ensure it efficient and safe enough to integrate into an application.