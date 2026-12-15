/// <reference types="vite/client" />

declare namespace React {
  type FC<P = {}> = (props: P) => any;
  type ReactNode = any;
  type FormEvent<T = Element> = any;
  type ChangeEvent<T = Element> = any;
  type MouseEvent<T = Element> = any;
  function useState<T>(init: T | (() => T)): [T, (val: T | ((prev: T) => T)) => void];
  function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  function useMemo<T>(factory: () => T, deps: any[]): T;
  function useRef<T>(initialValue: T): { current: T };
  function useCallback<T extends Function>(callback: T, deps: any[]): T;
  const StrictMode: any;
}

declare module 'react' {
  export = React;
}

declare module 'react-dom/client' {
  export function createRoot(container: Element | DocumentFragment): {
    render(children: any): void;
    unmount(): void;
  };
}

declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
