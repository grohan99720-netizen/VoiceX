const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("voiceXDesktop", {
  platform: process.platform,
  appName: "VoiceX",
});
