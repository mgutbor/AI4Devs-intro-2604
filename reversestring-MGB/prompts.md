# Prompts y Chatbot Utilizado

## Chatbot

- Chatbot utilizado: ChatGPT (OpenAI)

- Modelo: GPT-5.3

---

## Prompt 1

You are a web developer. Your task is to build a simple web page that reverses a string entered by the user.

Requirements:
- Create the HTML code into index.html and the JS code into script.js
- Implement the logic in JavaScript to reverse a string.
- The user should be able to input text, trigger an action (e.g., a button), and see the reversed result displayed on the page.
- Example: if the user inputs AI4Devs, the output should be sveD4IA.

Constraints:
- Do not use external libraries or frameworks.
- Keep the solution simple and readable.
- Separate structure (HTML) and logic (JavaScript) properly.

Deliverables:
- Updated index.html
- Updated script.js
- Clear comments in the code explaining the logic.

---

## Prompt 2

You are a web developer improving an existing web page that reverses a user-input string.

**Context**:

New Requirements:
- The reverse button should only be visible when the input text has more than 3 characters.
- The reversed string must update in real time as the user types, without requiring the button to be clicked.

Constraints:
- Use only vanilla JavaScript (no external libraries).
- Keep the code clean, readable, and well-structured.
- Maintain separation between HTML and JavaScript.
- Avoid unnecessary complexity.

Expected Behavior:
- If the input length is ≤ 3 characters, the button is hidden.
- If the input length is > 3 characters, the button becomes visible.
- The reversed string updates instantly on each input change.

---

## Prompt 3 (Final)

You are a web developer improving an existing web page that reverses a user-input string in real time.

**Context**:

The current implementation:
- Uses index.html and script.js
- Updates the reversed string dynamically as the user types
- Shows a button only when the input length is greater than 3 characters

New Requirements:
- The reversed result should only be displayed when the input contains more than 3 characters.
- If the input has 3 or fewer characters, display a hyphen (-) instead of the reversed string.
- If the user reduces the input length from more than 3 characters to 3 or fewer, the displayed result must revert back to -.
- The input field must include a placeholder with the text: "Introduzca al menos 3 letras".

Constraints:
- Use only vanilla JavaScript (no external libraries).
- Keep code clean, readable, and well-structured.
- Maintain proper separation between HTML and JavaScript.

Expected Behavior:
- Input length ≤ 3 → display -
- Input length > 3 → display reversed string in real time
- Behavior updates immediately as the user types or deletes characters
