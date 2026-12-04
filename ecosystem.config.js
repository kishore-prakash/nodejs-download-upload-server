// PM2 config: pm2 start ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'fileserver',
      script: 'server.js',
      cwd: __dirname,
      args: '3000', // port
      autorestart: true,
      max_restarts: 10,
    },
  ],
};
