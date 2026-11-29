import "./App.css";
import { useState } from "react";

/**
 * useDebounce Hook
 *
 * Create a reusable custom React hook that returns a debounced value.
 *
 * Requirements:
 * ✓ Hook should accept a value and delay in milliseconds
 * ✓ Hook should return the debounced value
 * ✓ Debounced value should update only after the specified delay
 * ✓ If the value changes again before the delay expires, previous timer should be cancelled
 * ✓ Timer should be cleaned up on unmount
 * ✓ Hook should work with different value types, not only strings
 *
 * Example:
 *
 * const [query, setQuery] = useState('');
 * const debouncedQuery = useDebounce(query, 300);
 *
 * If user types:
 *
 * "r"
 * "re"
 * "rea"
 * "react"
 *
 * with less than 300ms between keystrokes,
 * debouncedQuery should become "react" only after the user stops typing
 * for 300ms.
 *
 * Acceptance Criteria:
 * ✓ Uses useState internally
 * ✓ Uses useEffect internally
 * ✓ Uses setTimeout
 * ✓ Uses clearTimeout in cleanup
 * ✓ Does not mutate the incoming value
 * ✓ Supports generic TypeScript values
 * ✓ Changing delay should affect the debounce behavior
 */

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = () => {
    setValue((val) => !val);
  };
  const setTrue = () => {
    setValue(true);
  };
  const setFalse = () => {
    setValue(false);
  };
  return {
    value,
    toggle,
    setTrue,
    setFalse,
  };
}
function App() {
  const { value: isOpen, toggle, setTrue, setFalse } = useToggle();

  return (
    <div>
      <p>{isOpen ? "Open" : "Closed"}</p>

      <button onClick={toggle}>Toggle</button>

      <button onClick={setTrue}>Open</button>

      <button onClick={setFalse}>Close</button>
    </div>
  );
}
export default App;
