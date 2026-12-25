import { defineRule } from 'vite-plus/lint/plugins';

export const noPrimitiveWrapper = defineRule({
  meta: {
    type: 'problem',
    messages: {
      wrapper:
        '{{name}} converts any input silently. Use toString(), Number.parseFloat(), or a comparison.',
    },
  },
  create(context) {
    return {
      Identifier(node): void {
        if (!['Boolean', 'Number', 'String'].includes(node.name)) {
          return;
        }
        const { parent } = node;
        const isConverted =
          (parent.type === 'CallExpression' || parent.type === 'NewExpression') &&
          (parent.callee === node || parent.arguments.some((argument) => argument === node));
        if (isConverted) {
          context.report({ node, messageId: 'wrapper', data: { name: node.name } });
        }
      },
    };
  },
});
