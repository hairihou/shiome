import { defineRule } from 'vite-plus/lint/plugins';

export const valibotTrim = defineRule({
  meta: {
    type: 'problem',
    messages: { missingTrim: 'Write v.pipe(v.string(), v.trim(), ...).' },
  },
  create(context) {
    const namespaces = new Set<string>();
    const functions = new Map<string, string>();

    const calledFunction = (node: unknown): string | undefined => {
      const { type, callee } = node as { type?: string; callee?: Callee };
      if (type !== 'CallExpression' || !callee) {
        return undefined;
      }
      if (callee.type === 'Identifier') {
        return functions.get(callee.name ?? '');
      }
      if (callee.type !== 'MemberExpression' || !namespaces.has(callee.object?.name ?? '')) {
        return undefined;
      }
      return callee.property?.name;
    };

    return {
      ImportDeclaration(node): void {
        if (node.source.value !== 'valibot') {
          return;
        }
        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportNamespaceSpecifier') {
            namespaces.add(specifier.local.name);
          }
          if (specifier.type === 'ImportSpecifier' && specifier.imported.type === 'Identifier') {
            functions.set(specifier.local.name, specifier.imported.name);
          }
        }
      },
      CallExpression(node): void {
        if (calledFunction(node) !== 'string') {
          return;
        }
        const { parent } = node;
        const isTrimmed =
          parent.type === 'CallExpression' &&
          ['pipe', 'pipeAsync'].includes(calledFunction(parent) ?? '') &&
          parent.arguments[0] === node &&
          calledFunction(parent.arguments[1] ?? {}) === 'trim';
        if (!isTrimmed) {
          context.report({ node, messageId: 'missingTrim' });
        }
      },
    };
  },
});

type Callee = {
  type: string;
  name?: string;
  object?: { name?: string };
  property?: { name?: string };
};
