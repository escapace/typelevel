import { escapace } from 'oxlint-config-escapace'

export default escapace({
  rules: {
    // Type-level utilities use `{}` and `any` as type operands on purpose.
    'typescript/no-empty-object-type': 'off',
    'typescript/no-explicit-any': 'off',
  },
})
