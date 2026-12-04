import React from "react";
import { Unity, useUnityContext } from "react-unity-webgl";

export default function Games() {
  const { unityProvider } = useUnityContext({
    loaderUrl: `${import.meta.env.BASE_URL}games/escapeextinction/Build/escapeextinction.loader.js`,
    dataUrl: `${import.meta.env.BASE_URL}games/escapeextinction/Build/escapeextinction.data`,
    frameworkUrl: `${import.meta.env.BASE_URL}games/escapeextinction/Build/escapeextinction.framework.js`,
    codeUrl: `${import.meta.env.BASE_URL}games/escapeextinction/Build/escapeextinction.wasm`,
  });

  return <Unity unityProvider={unityProvider} />
}