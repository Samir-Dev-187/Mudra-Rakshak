// Allow importing image assets as strings
declare module '*.png' {
  const value: string;
  export default value;
}

declare module '*.jpg' {
  const value: string;
  export default value;
}

declare module '*.jpeg' {
  const value: string;
  export default value;
}

declare module '*.svg' {
  const value: string;
  export default value;
}

// Fallback for any unknown module specifiers sometimes present in the repo
declare module 'figma:asset/*' {
  const value: string;
  export default value;
}

declare module '*';
