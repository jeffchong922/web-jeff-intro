module.exports = {
  apps: [
    {
      name: 'web-jeff-intro',
      script: 'npm',
      args: 'start -- -H 127.0.0.1',
      cwd: __dirname,
      watch: false,
      env: {
        NODE_ENV: 'production',
        PORT: process.env.PORT || 9527,
        HOSTNAME: '127.0.0.1',
      },
    },
  ],
};
