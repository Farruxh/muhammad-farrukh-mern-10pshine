export default {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["@testing-library/jest-dom", "<rootDir>/jest.config.js"],
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },
};
