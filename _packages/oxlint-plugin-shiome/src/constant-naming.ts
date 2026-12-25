import type { ESTree } from 'vite-plus/lint/plugins';
import { defineRule } from 'vite-plus/lint/plugins';

export const constantNaming = defineRule({
  meta: {
    type: 'suggestion',
    messages: {
      upperCase: 'Name {{name}} in camelCase. Upper case is only for environment variables.',
      reservedPascalCase:
        'Name {{name}} in camelCase. PascalCase is for an `as const` object followed by its type.',
      detachedType:
        'Declare `type {{name}}` on the line right after the `as const` object {{name}}.',
      differentTypeName: 'Give the type {{type}} and its `as const` object {{name}} the same name.',
    },
  },
  create(context) {
    return {
      VariableDeclarator(node): void {
        if (node.id.type !== 'Identifier' || node.parent.type !== 'VariableDeclaration') {
          return;
        }
        const { name } = node.id;
        if (/^[A-Z][A-Z0-9_]+$/.test(name)) {
          context.report({ node: node.id, messageId: 'upperCase', data: { name } });
          return;
        }
        if (!/^[A-Z]/.test(name) || buildsNamedValue(node.init)) {
          return;
        }
        const value = node.init ? context.sourceCode.getText(node.init) : '';
        if (!/^\{[^]*\} as const$/.test(value)) {
          context.report({ node: node.id, messageId: 'reservedPascalCase', data: { name } });
          return;
        }
        const statement =
          node.parent.parent.type === 'ExportNamedDeclaration' ? node.parent.parent : node.parent;
        const siblings = statementsIn(statement.parent);
        const next = siblings[siblings.findIndex((sibling) => sibling === statement) + 1];
        const declaration = next?.type === 'ExportNamedDeclaration' ? next.declaration : next;
        const isAttached =
          declaration?.type === 'TSTypeAliasDeclaration' &&
          declaration.id.name === name &&
          next?.loc.start.line === statement.loc.end.line + 1;
        if (!isAttached) {
          context.report({ node: node.id, messageId: 'detachedType', data: { name } });
        }
      },
      TSTypeAliasDeclaration(node): void {
        const source = context.sourceCode.getText(node.typeAnnotation);
        const name = /^\(typeof (\w+)\)\[keyof typeof \1\]$/.exec(source)?.[1];
        if (name && name !== node.id.name) {
          context.report({
            node: node.id,
            messageId: 'differentTypeName',
            data: { type: node.id.name, name },
          });
        }
      },
    };
  },
});

const statementsIn = (container: ESTree.Node): readonly ESTree.Node[] =>
  container.type === 'Program' ||
  container.type === 'BlockStatement' ||
  container.type === 'TSModuleBlock'
    ? container.body
    : [];

const buildsNamedValue = (value: { type: string } | null): boolean =>
  ['ArrowFunctionExpression', 'CallExpression', 'ClassExpression', 'FunctionExpression'].includes(
    value?.type ?? '',
  );
