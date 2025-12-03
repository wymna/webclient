const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const ReactRefreshTypeScript = require('react-refresh-typescript');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const webpack = require('webpack');
const express = require('express');
const { includes } = require('lodash');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const isDevelopment = process.env.NODE_ENV !== 'production';
module.exports = {
  mode: isDevelopment ? 'development' : 'production',
  entry: './src/index.tsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name][hash].js',
    chunkFilename: '[name]_[chunkhash]_chunk.js',
    clean: true,
  },
  devtool: 'source-map',
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
    plugins: [new TsconfigPathsPlugin()],
    // alias: {
    //     '@styled': path.resolve(__dirname, 'src/styled'),
    //     '@component': path.resolve(__dirname, 'src/component'),
    //   }
  },
  optimization: {
    //minimizer:[new cssMinimizerWebpackPlugin()], //压缩css文件,
    // minsize:1200,
    splitChunks: {
      // maxSize:100000,
      cacheGroups: {
        commons: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendor',
          // cacheGroupKey here is `commons` as the key of the cacheGroup
          chunks: 'all',
        },
      },
    },
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
            plugins: [isDevelopment && require.resolve('react-refresh/babel')].filter(Boolean),
          },
        },
      },
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'ts-loader',
          options: {
            // getCustomTransformers: () => ({
            //   before: [isDevelopment && ReactRefreshTypeScript()].filter(Boolean),
            // }),
            transpileOnly: isDevelopment,
          },
        },
      },
      {
        test: /\.css$/,
        include: path.resolve(__dirname, 'node_modules/reactflow/dist'),
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(s*)css$/,
        exclude: /node_modules/,
        use: ['style-loader', 'css-loader'],
        // use: ["css-loader", "sass-loader"],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      filename: 'index.html',
      inject: true,
      template: path.resolve(__dirname, 'public', 'index.html'),
      // publicPath:path.resolve(__dirname, 'dist/')
      publicPath: '/',
    }),
    new webpack.DefinePlugin({
      'process.env.MOCK': JSON.stringify(process.env.MOCK) || undefined,
      'process.env.BACKEND': JSON.stringify(process.env.BACKEND) || undefined,
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
    }),
    new ForkTsCheckerWebpackPlugin(),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'public'),
          to: path.resolve(__dirname, 'dist'),
          globOptions: {
            ignore: ['**/index.html'], // 忽略 index.html 文件
          },
        },
      ],
    }),
    ...[isDevelopment && new ReactRefreshWebpackPlugin()].filter(Boolean),
  ],
  devServer: {
    client: {
      overlay: {
        warnings: false,
        // progress: true,
      },
    },
    host: '0.0.0.0',
    port: '3003',
    hot: true,
    historyApiFallback: true,
    // proxy: {
    //   '/pokemon/bulbasaur': {
    //     target: 'https://pokeapi.co/api/v2',  // 实际 API 的地址
    //     //pathRewrite: {'^/pokemon/bulbasaur': ''},  // 移除 '/pokemon' 前缀
    //     changeOrigin: true
    //   }
    // },
    setupMiddlewares: (middlewares, devServer) => {
      if (!devServer) {
        throw new Error('webpack-dev-server is not defined');
      }
      devServer.app.use(
        '/mocks',
        (req, res, next) => {
          req.url = `${req.url.indexOf('?') === -1 ? req.url : req.url.substring(0, req.url.indexOf('?'))}.json`;
          next();
        },
        express.static(path.join(__dirname, 'mocks'))
      );

      return middlewares;
    },
  },
  // allowedHosts: 'all',
};
