// Stops the build on page content that could run code. MDX pages are programs, and anyone can send one.
interface Node {
  type: string;
  name?: string | null;
  url?: string;
  attributes?: { type: string; name?: string; value?: unknown }[];
  children?: Node[];
  position?: { start: { line: number } };
}

const allowedTags = ['KnownIssue', 'SectionCards', 'TutorialDirectory'];
const codeNodes = ['mdxjsEsm', 'mdxFlowExpression', 'mdxTextExpression'];

function problem(node: Node): string | undefined {
  if (codeNodes.includes(node.type)) return 'JavaScript is not allowed in a page. Write `\\{` for a brace.';
  if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
    if (!allowedTags.includes(node.name ?? '')) return `<${node.name ?? ''}> is not allowed in a page. Write \`\\<\` for a less-than sign.`;
    if (node.attributes?.some((a) => a.type !== 'mdxJsxAttribute' || (a.value != null && typeof a.value !== 'string'))) {
      return `Attributes of <${node.name}> must be plain text in quotes.`;
    }
  }
  if (node.url !== undefined && /^[a-z][a-z\d+.-]*:/i.test(node.url) && !/^(https?|mailto):/i.test(node.url)) {
    return `The link ${node.url} is not a web address.`;
  }
}

export function remarkContentGuard() {
  return (tree: Node, file: { path?: string }) => {
    const visit = (node: Node) => {
      const message = problem(node);
      if (message) throw new Error(`${file.path ?? 'page'}:${node.position?.start.line ?? 0}: ${message}`);
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
