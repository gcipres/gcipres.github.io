import React from "react";
import { Unity, useUnityContext } from "react-unity-webgl";

export default function Games() {
  const { unityProvider } = useUnityContext({
    loaderUrl: `${import.meta.env.BASE_URL}games/blockstack/Build/blockstack.loader.js`,
    dataUrl: `${import.meta.env.BASE_URL}games/blockstack/Build/blockstack.data`,
    frameworkUrl: `${import.meta.env.BASE_URL}games/blockstack/Build/blockstack.framework.js`,
    codeUrl: `${import.meta.env.BASE_URL}games/blockstack/Build/blockstack.wasm`,
  });

  return <Unity unityProvider={unityProvider} />
}