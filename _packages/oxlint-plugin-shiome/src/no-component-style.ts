import { defineRule } from 'vite-plus/lint/plugins';

const styleAttributes = new Set(['class', 'style']);

export const noComponentStyle = defineRule({
  meta: {
    type: 'problem',
    messages: {
      styledComponent:
        'Do not pass {{attribute}} to a component. Add a variant prop to it instead.',
    },
  },
  create(context) {
    return {
      JSXAttribute(node): void {
        if (node.name.type !== 'JSXIdentifier' || !styleAttributes.has(node.name.name)) {
          return;
        }
        const element = node.parent;
        if (element.type !== 'JSXOpeningElement') {
          return;
        }
        const isComponent =
          element.name.type === 'JSXMemberExpression' ||
          (element.name.type === 'JSXIdentifier' && /^[A-Z]/.test(element.name.name));
        if (isComponent) {
          context.report({
            node,
            messageId: 'styledComponent',
            data: { attribute: node.name.name },
          });
        }
      },
    };
  },
});
