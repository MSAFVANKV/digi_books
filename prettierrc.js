import prettierPluginTailwindcss from 'prettier-plugin-tailwindcss';

const prettierConfig = {
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  printWidth: 100,
  plugins: [prettierPluginTailwindcss],
};

export default prettierConfig;
