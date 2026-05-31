export default {
  name: "Geetar Star",
  description: "I want a web app that will helkp people learn how to play the guitar",
  type: "monorepo",
  apps: [
    {
      build: {
        command: "bun build"
      },
      dependencies: [],
      features: [],
      name: "web",
      type: "web-app",
      path: "apps/web",
      description: "I want a web app that will helkp people learn how to play the guitar",
      dev: {
        command: "bun dev",
        port: 10000
      }
    }
  ]
};
