module.exports = {
  root: true,
  extends: ["@next/eslint-config-next"],
  settings: {
    next: {
      rootDir: ["apps/*/"],
    },
  },
};
