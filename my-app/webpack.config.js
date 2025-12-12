// webpack.config.js
module.exports = function (config) {
  const temp = {
    ...config,
    // devServer: {
    //   ...config.devServer,
    //   proxy: {
    //     '/api/packages': {
    //       target: 'http://localhost:3000',
    //       changeOrigin: true,
    //     },
    //   },
    // },
  };
  return temp
};