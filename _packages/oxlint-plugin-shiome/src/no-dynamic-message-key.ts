import { defineRule } from 'vite-plus/lint/plugins';

export const noDynamicMessageKey = defineRule({
  meta: {
    type: 'problem',
    messages: {
      dynamicKey: 'Pass the key to t() as a string literal, so unused phrases can be found.',
    },
  },
  create(context) {
    return {
      CallExpression(node): void {
        if (node.callee.type !== 'Identifier' || node.callee.name !== 't') {
          return;
        }
        const [key] = node.arguments;
        if (key?.type !== 'Literal') {
          context.report({ node, messageId: 'dynamicKey' });
        }
      },
    };
  },
});
