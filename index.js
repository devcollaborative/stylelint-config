module.exports = {
  extends: [
    'stylelint-config-standard-scss',
    'stylelint-config-recess-order',
  ],

  plugins: [
    'stylelint-scss',
    'stylelint-order',
    'stylelint-declaration-block-no-ignored-properties',
  ],

  rules: {

    // ---------------------------------------------------------------------------
    // Selectors
    // ---------------------------------------------------------------------------

    // Don't use ID selectors, unless absolutely necessary (e.g. 3rd-party library/plugin/module override).
    'selector-max-id': 0,

    'selector-no-qualifying-type': true,
    'selector-max-compound-selectors': 4,
    'selector-class-pattern': [
      '^[a-z][a-z0-9_-]*$',
      {
        message: 'Class names must be lowercase, hyphenated, or underscored.',
      },
    ],

    // ---------------------------------------------------------------------------
    // Color and values
    // ---------------------------------------------------------------------------

    // No named colors, use hex or a design token variable.
    'color-named': 'never',

    // Avoid transition: all, to avoid unintended side-effects and performance issues.
    'declaration-property-value-disallowed-list': {
      '/^transition/': ['/^all /'],
    },

    'declaration-no-important': true,

    'declaration-property-unit-allowed-list': { 'line-height': [] },

    'shorthand-property-no-redundant-values': true,

    // Longhand properties can make code less readable.
    'declaration-block-no-redundant-longhand-properties': null,

    // Allow double hyphens in custom property names to support WordPress variables, e.g. --wp--preset--color--primary
    'custom-property-pattern': '^[a-z][a-z0-9]*(-{1,2}[a-z0-9]+)*$',

    // ---------------------------------------------------------------------------
    // SCSS
    // ---------------------------------------------------------------------------

    // Disable standard check in favor of SCSS version
    'at-rule-no-unknown': null,
    'scss/at-rule-no-unknown': true,

    // Disable standard rules that cause false positives in SCSS
    'no-invalid-position-at-import-rule': null,
    'no-invalid-position-declaration': null,

    // Use mixins instead of @extend. @extend can lead to unpredictable results.
    'at-rule-disallowed-list': ['debug', 'extend'],

    // Use @use Sass functions, e.g. math.div() not divide()
    'scss/no-global-function-names': true,

    'scss/no-duplicate-dollar-variables': true,
    'scss/dollar-variable-pattern': [
      '^[_]?[a-z][a-z0-9-]+$',
      { message: 'Variable names must be lowercase and hyphenated' },
    ],
    'scss/at-function-pattern': [
      '^[a-z][a-z0-9-]+$',
      { message: 'Function names must be lowercase and hyphenated' },
    ],
    'scss/percent-placeholder-pattern': [
      '^[a-z][a-z0-9-]+$',
      { message: 'Placeholder names must be lowercase and hyphenated' },
    ],

    'scss/operator-no-unspaced': true,
    'scss/at-mixin-no-risky-nesting-selector': true,

    // Use full class names instead of &, to avoid unsearchable class names and unnecessary nesting
    // e.g. .card__header { } not .card { &__header { } }
    'scss/selector-no-union-class-name': true,

    // Avoid unnecessary & nesting selector, e.g. .card { .card__header { ... } } not .card { & .card__header { ... } }
    'scss/selector-no-redundant-nesting-selector': true,

    // Avoid leading underscores in @use/@forward, e.g. @use "variables" not @use "_variables"
    'scss/load-no-partial-leading-underscore': true,

    'scss/at-import-partial-extension-disallowed-list': ['scss'],

    // ---------------------------------------------------------------------------
    // Structure
    // ---------------------------------------------------------------------------

    // 3 levels, with option for pseudo-classes/hover states/media queries.
    'max-nesting-depth': 4,

    'order/order': [
      [
        'custom-properties',
        'dollar-variables',
        { type: 'at-rule', name: 'include', hasBlock: false },
        'declarations',
        { type: 'at-rule', name: 'include', hasBlock: true },
        'rules',
      ],
    ],

    'plugin/declaration-block-no-ignored-properties': true,
  },
};
