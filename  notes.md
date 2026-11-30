# Notes about solved tasks

## React

### useHover

use `mouseenter` and `mouseleave` because it will trigger only for target ref
instead of `mouseover / mouseout` - these variants triggger even for child elements
bubbling to the current

`ref.current` mutable value it might be changed

```
if (ref.current) {
  ref.current.addEventListener(...)
}

return () => {
  if (ref.current) {
    ref.current.removeEventListener(...)
  }
}
----------------
setup:
ref.current → element A

...

cleanup:
ref.current → element B / null
```
better save element 

```
useEffect(() => {
  const element = ref.current;

  if (!element) {
    return;
  }

  element.addEventListener("mouseenter", handleMouseEnter);
  element.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    element.removeEventListener("mouseenter", handleMouseEnter);
    element.removeEventListener("mouseleave", handleMouseLeave);
  };
}, []);
```
### Accordion

better use functional variant of setting state

```
setIsOpen((prev) => (prev === item.id ? null : item.id))

```
accessibility
 
aria-expanded={isCurrOpen} - tells the screen reader that is open this controlled block or not
aria-controls={controlId} - tells the screen reader that which content it is control
