import type { ESTree } from 'vite-plus/lint/plugins';
import { defineRule } from 'vite-plus/lint/plugins';

export const valibotTrim = defineRule({
  meta: {
    type: 'problem',
    messages: { missingTrim: 'Write v.pipe(v.string(), v.trim(), ...).' },
  },
  create(context) {
    const namespaces = new Set<string>();
    const functions = new Map<string, string>();

    const calledFunction = (node: ESTree.Node): string | undefined => {
      if (node.type !== 'CallExpression') {
        return undefined;
      }
      const { callee } = node;
      if (callee.type === 'Identifier') {
        return functions.get(callee.name);
      }
      if (
        callee.type !== 'MemberExpression' ||
        callee.object.type !== 'Identifier' ||
        !namespaces.has(callee.object.name) ||
        callee.property.type !== 'Identifier'
      ) {
        return undefined;
      }
      return callee.property.name;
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
        const [first, second] = parent.type === 'CallExpression' ? parent.arguments : [];
        const isTrimmed =
          ['pipe', 'pipeAsync'].includes(calledFunction(parent) ?? '') &&
          first === node &&
          second !== undefined &&
          calledFunction(second) === 'trim';
        if (!isTrimmed) {
          context.report({ node, messageId: 'missingTrim' });
        }
      },
    };
  },
});
