import { defineRule } from 'vite-plus/lint/plugins';

const nonSchemaFunctions =
  /^(assert|config|flatten|is|isOfKind|isOfType|isValiError|parse|parser|safeParse|safeParser|summarize|(parse|parser|safeParse|safeParser)Async)$/;

const typeSuffixes: Record<string, RegExp> = {
  'v.InferInput': /^[A-Z]\w*Input$/,
  'v.InferOutput': /^[A-Z]\w*(Output|Data)$/,
};

export const valibotNaming = defineRule({
  meta: {
    type: 'suggestion',
    messages: {
      schema: 'Name the schema {{name}} in PascalCase with the suffix Schema.',
      type: 'End {{name}} with Input or Output, or with Data when both types are identical.',
    },
  },
  create(context) {
    return {
      VariableDeclarator(node): void {
        if (node.id.type !== 'Identifier' || node.init?.type !== 'CallExpression') {
          return;
        }
        const called = /^v\.(\w+)$/.exec(context.sourceCode.getText(node.init.callee))?.[1];
        if (!called || nonSchemaFunctions.test(called)) {
          return;
        }
        if (!/^[A-Z]\w*Schema$/.test(node.id.name)) {
          context.report({ node: node.id, messageId: 'schema', data: { name: node.id.name } });
        }
      },
      TSTypeAliasDeclaration(node): void {
        if (node.typeAnnotation.type !== 'TSTypeReference') {
          return;
        }
        const suffix = typeSuffixes[context.sourceCode.getText(node.typeAnnotation.typeName)];
        if (suffix && !suffix.test(node.id.name)) {
          context.report({ node: node.id, messageId: 'type', data: { name: node.id.name } });
        }
      },
    };
  },
});
