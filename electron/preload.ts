import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  saveQuizData: (data: any) => ipcRenderer.invoke('save-quiz-data', data),
  loadQuizData: () => ipcRenderer.invoke('load-quiz-data'),
  getAppVersion: () => ipcRenderer.invoke('get-app-version')
});

// Type declaration for TypeScript
declare global {
  interface Window {
    electron: {
      saveQuizData: (data: any) => Promise<{ success: boolean }>;
      loadQuizData: () => Promise<{ success: boolean; data: any }>;
      getAppVersion: () => Promise<string>;
    };
  }
}
