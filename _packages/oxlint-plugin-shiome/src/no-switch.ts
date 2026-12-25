import { defineRule } from 'vite-plus/lint/plugins';

export const noSwitch = defineRule({
  meta: {
    type: 'suggestion',
    messages: { switchStatement: 'Look the value up in an object literal typed with Record.' },
  },
  create(context) {
    return {
      SwitchStatement(node): void {
        context.report({ node, messageId: 'switchStatement' });
      },
    };
  },
});
