// eslint-disable-next-line strict
'use strict';

const noopServiceWorkerMiddleware = require('react-dev-utils/noopServiceWorkerMiddleware');
const paths = require('./paths');
const fs = require('fs');

const protocol = process.env.HTTPS === 'true' ? 'https' : 'http';

module.exports = function(proxy, allowedHost) {
  return {
    allowedHosts: process.env.DANGEROUSLY_DISABLE_HOST_CHECK === 'true'
      ? 'all'
      : allowedHost ? [allowedHost] : 'auto',
    compress: true,
    client: { logging: 'none', overlay: { errors: true, warnings: false } },
    static: { directory: paths.appPublic, watch: true },
    devMiddleware: { publicPath: '/', stats: 'none' },
    hot: true,
    server: protocol,
    historyApiFallback: { disableDotRule: true },
    proxy,
    setupMiddlewares(middlewares, devServer) {
      if (fs.existsSync(paths.proxySetup)) {
        require(paths.proxySetup)(devServer.app);
      }
      middlewares.unshift(noopServiceWorkerMiddleware());
      return middlewares;
    },
  };
};
