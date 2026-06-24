"use strict";

const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const ESLintPlugin = require("eslint-webpack-plugin");
const { VueLoaderPlugin } = require("vue-loader");

module.exports = {
  entry: {
    app: './src/index.js',
  },
  resolve: {
    alias: {
      vue$: path.resolve(__dirname, "../node_modules/vue/dist/vue.esm.js")
    },
    extensions: [".js", ".vue", ".json"]
  },  module: {
    rules: [
      {
        test: /\.vue$/,
        use: "vue-loader"
      },
      {
        test: /\.css$/,
        use: ["vue-style-loader", "css-loader"]
      },
      {
        test: /\.(jpe?g|png)$/i,
        loader: "responsive-loader",
        options: {
          adapter: require("responsive-loader/sharp"),
          sizes: [800],
          // size: 1200,
          placeholder: true,
          placeholderSize: 50,
          outputPath: 'assets/images'
        }
      },
      {
        test: /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "[name].[ext]",
              outputPath: "fonts/"
            }
          }
        ]
      },
      {
        test: /\.js$/,
        use: "babel-loader"
      }
    ]
  },
  plugins: [
    new ESLintPlugin({
      extensions: ["js", "vue"],
      files: "src/**/*",
      emitWarning: true,
      fix: true
    }),
    new HtmlWebpackPlugin({
      template: "template.html",
      filename: "index.html",
      inject: true
    }),
    new VueLoaderPlugin()
  ]
};
