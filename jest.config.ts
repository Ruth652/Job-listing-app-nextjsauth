module.exports = {
    testEnvironment: "jsdom",
    moduleNameMapper: {
      // Handle CSS imports (Next.js style imports)
      "\\.(css|less|scss|sass)$": "identity-obj-proxy",
      // Handle module aliases (if you use `@/` in Next.js)
      "^@/(.*)$": "<rootDir>/$1",
    },
    setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
    testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/"],
    transform: {
      "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
    },
  };
  