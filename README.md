React is a javascript library (not framework) that's used to easily build and arrange user interfaces for web applications.

React focuses on building a web application using components.

A component is a self-contained section of code that functions as a reusable building blocks.

React uses a syntax extention of javascript known as jsx, meaning javascript xml.
 - jsx allows you to write html like code within the javascript files

 React also utilizes a virtual dom. It's a lightweight version of the real dom of a web page. We can keep track of any changes made to the virtual dom and only apply that specific change to the real dom without needing to refresh the entire web page (this reduces rendering performance overhead).



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).
