import React from "react";
import { Unity, useUnityContext } from "react-unity-webgl";

export default function Game() {
  const { unityProvider } = useUnityContext({
    loaderUrl: `${import.meta.env.BASE_URL}games/dinorun/Build/dinorun.loader.js`,
    dataUrl: `${import.meta.env.BASE_URL}games/dinorun/Build/dinorun.data`,
    frameworkUrl: `${import.meta.env.BASE_URL}games/dinorun/Build/dinorun.framework.js`,
    codeUrl: `${import.meta.env.BASE_URL}games/dinorun/Build/dinorun.wasm`,
  });

  return <Unity unityProvider={unityProvider} />
}