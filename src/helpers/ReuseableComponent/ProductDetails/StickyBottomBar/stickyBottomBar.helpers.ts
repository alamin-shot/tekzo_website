// mouse targets are DOM nodes; `contains(null)` is false
export const asNode = (target: EventTarget | null): Node | null => (target instanceof Node ? target : null);
