type MdNode = {
  type: string;
  value?: string;
  name?: string | null;
  attributes?: unknown[];
  children?: MdNode[];
};

const SKIP_TYPES = new Set([
  "code",
  "inlineCode",
  "html",
  "yaml",
  "toml",
  "mdxjsEsm",
  "mdxFlowExpression",
  "mdxTextExpression",
]);

function isMark(node: MdNode): boolean {
  return (
    (node.type === "mdxJsxTextElement" || node.type === "mdxJsxFlowElement") &&
    node.name === "mark"
  );
}

function markNode(children: MdNode[]): MdNode {
  return {
    type: "mdxJsxTextElement",
    name: "mark",
    attributes: [],
    children,
  };
}

function findClose(
  children: MdNode[],
  startIndex: number,
  startOffset: number
): { index: number; offset: number } | null {
  for (let index = startIndex; index < children.length; index += 1) {
    const node = children[index];
    if (node.type !== "text" || node.value == null) {
      if (SKIP_TYPES.has(node.type) || isMark(node)) return null;
      continue;
    }
    const from = index === startIndex ? startOffset : 0;
    const offset = node.value.indexOf("==", from);
    if (offset !== -1) return { index, offset };
  }
  return null;
}

function transformChildren(children: MdNode[]): MdNode[] {
  const next: MdNode[] = [];

  for (let index = 0; index < children.length; index += 1) {
    const node = children[index];

    if (node.type !== "text" || node.value == null) {
      if (node.children && !SKIP_TYPES.has(node.type) && !isMark(node)) {
        node.children = transformChildren(node.children);
      }
      next.push(node);
      continue;
    }

    let cursor = 0;
    let value = node.value;

    while (cursor < value.length) {
      const open = value.indexOf("==", cursor);
      if (open === -1) {
        next.push({ type: "text", value: value.slice(cursor) });
        break;
      }

      if (open > cursor) {
        next.push({ type: "text", value: value.slice(cursor, open) });
      }

      const sameNodeClose = value.indexOf("==", open + 2);
      if (sameNodeClose !== -1) {
        const inner = value.slice(open + 2, sameNodeClose);
        if (inner.length > 0) {
          next.push(markNode([{ type: "text", value: inner }]));
          cursor = sameNodeClose + 2;
          value = value;
          continue;
        }
        next.push({ type: "text", value: "==" });
        cursor = open + 2;
        continue;
      }

      const close = findClose(children, index + 1, 0);
      if (!close) {
        next.push({ type: "text", value: value.slice(open) });
        break;
      }

      const inner: MdNode[] = [];
      const lead = value.slice(open + 2);
      if (lead) inner.push({ type: "text", value: lead });

      for (let mid = index + 1; mid < close.index; mid += 1) {
        const child = children[mid];
        if (child.children && !SKIP_TYPES.has(child.type) && !isMark(child)) {
          child.children = transformChildren(child.children);
        }
        inner.push(child);
      }

      const closeNode = children[close.index];
      const closeValue = closeNode.value ?? "";
      const tail = closeValue.slice(0, close.offset);
      if (tail) inner.push({ type: "text", value: tail });

      if (inner.length === 0) {
        next.push({ type: "text", value: value.slice(open) });
        break;
      }

      next.push(markNode(inner));
      children[close.index] = {
        type: "text",
        value: closeValue.slice(close.offset + 2),
      };
      index = close.index - 1;
      break;
    }
  }

  return next;
}

export default function remarkHighlight() {
  return (tree: MdNode) => {
    if (tree.children) tree.children = transformChildren(tree.children);
  };
}
