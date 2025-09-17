// NOTE there's a weird bug in Deno so that auto imports try to go through
// @types/react :shrug:
declare module "react" {
  // @ts-types="@types/react"
  import {
    memo,
    RefObject,
    StrictMode,
    useCallback,
    useEffect,
    useImperativeHandle,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    MouseEvent,
    JSX,
    Fragment,
  } from "npm:react";
  export {
    memo,
    RefObject,
    StrictMode,
    useCallback,
    useEffect,
    useImperativeHandle,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    MouseEvent,
    JSX,
    Fragment,
  };
}
