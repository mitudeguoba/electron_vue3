// src/utils/serialfuc.d.ts
declare module '*.cjs' {
  const content: any;
  export default content;
}

// 或者更精确地声明你的串口模块
declare module '../serial.cjs' {
  export function searchSerialPort(): Promise<string[]>;
  export function openSerialPort(port: any): Promise<any>;
}