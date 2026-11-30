import "./App.css";
import { useState } from "react";
/**
 * Accordion Component
 *
 * Create a reusable Accordion component that displays
 * a list of expandable/collapsible sections.
 *
 * Requirements:
 * ✓ Accordion receives a list of items
 * ✓ Each item has:
 *   - id
 *   - title
 *   - content
 * ✓ Initially all items are closed
 * ✓ Clicking on an item title opens its content
 * ✓ Clicking the same item again closes it
 * ✓ Only one accordion item can be open at a time
 * ✓ Clicking another item closes the previously opened item
 * ✓ Component should have proper TypeScript types
 *
 * Example:
 *
 * const items = [
 *   {
 *     id: '1',
 *     title: 'What is React?',
 *     content: 'React is a JavaScript library for building user interfaces.',
 *   },
 *   {
 *     id: '2',
 *     title: 'What is TypeScript?',
 *     content: 'TypeScript is JavaScript with static typing.',
 *   },
 *   {
 *     id: '3',
 *     title: 'What is an Accordion?',
 *     content: 'An Accordion shows and hides sections of content.',
 *   },
 * ];
 *
 * <Accordion items={items} />
 *
 *
 * Expected behavior:
 *
 * [ What is React?        ]
 *
 * click
 *
 * [ What is React?        ]
 * React is a JavaScript library...
 *
 * [ What is TypeScript?   ]
 * [ What is an Accordion? ]
 *
 *
 * Then click "What is TypeScript?"
 *
 * [ What is React?        ]
 *
 * [ What is TypeScript?   ]
 * TypeScript is JavaScript with static typing.
 *
 * [ What is an Accordion? ]
 *
 *
 * Acceptance Criteria:
 * ✓ Uses useState
 * ✓ Does not create separate state for every accordion item
 * ✓ Stores only the information necessary to determine
 *   which item is currently open
 * ✓ Clicking opened item closes it
 * ✓ Clicking another item opens the new item
 *   and closes the previous one
 * ✓ Uses stable id as React key
 * ✓ Does not mutate the incoming items array
 * ✓ Has proper TypeScript types
 * ✓ Accordion titles are interactive buttons
 * ✓ Basic accessibility attributes are included
 */

const items = [
  {
    id: "1",
    title: "What is React?",
    content: "React is a JavaScript library for building user interfaces.",
  },
  {
    id: "2",
    title: "What is TypeScript?",
    content: "TypeScript is JavaScript with static typing.",
  },
  {
    id: "3",
    title: "What is an Accordion?",
    content: "An Accordion shows and hides sections of content.",
  },
];
type AccordionItem = {
  id: string;
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
};

function Accordion({ items }: AccordionProps) {
  const [isOpen, setIsOpen] = useState<string | null>(null);

  return (
    <div className="accordion">
      {items.map((item) => {
        const controlId = `accordion-content-${item.id}`;
        const isCurrOpen = isOpen === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                onClick={() =>
                  setIsOpen((prev) => (prev === item.id ? null : item.id))
                }
                aria-expanded={isCurrOpen}
                aria-controls={controlId}
              >
                {item.title}
              </button>
            </h3>
            <p
              id={controlId}
              style={{ display: isCurrOpen ? "block" : "none" }}
            >
              {item.content}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function App() {
  return (
    <div>
      <Accordion items={items} />
    </div>
  );
}
export default App;
