import type { Middleware } from "@reduxjs/toolkit";

export const loggerMiddleware: Middleware = (store) => (next) => (action) => {
  console.log("Previous state ====> ", store.getState());
  console.log("Action ====> ", action);

  next(action);

  const statement = `We can use third-party middle wares (such as a third-party logger middlware from 'redux-logger' {npm install redux-logger [npm i -D @types/redux-logger(if the project is a TS project)] }) as well.`;

  console.log("Current State ====> ", store.getState());
  console.warn(statement);
};
