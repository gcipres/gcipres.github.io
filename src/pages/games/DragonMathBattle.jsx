import React from "react";
import { Unity, useUnityContext } from "react-unity-webgl";

export default function Games() {
  const { unityProvider } = useUnityContext({
    loaderUrl: `${import.meta.env.BASE_URL}games/dragonmathbattle/Build/dragonmathbattle.loader.js`,
    dataUrl: `${import.meta.env.BASE_URL}games/dragonmathbattle/Build/dragonmathbattle.data.unityweb`,
    frameworkUrl: `${import.meta.env.BASE_URL}games/dragonmathbattle/Build/dragonmathbattle.framework.js.unityweb`,
    codeUrl: `${import.meta.env.BASE_URL}games/dragonmathbattle/Build/dragonmathbattle.wasm.unityweb`,
  });

  return <Unity unityProvider={unityProvider} />
}