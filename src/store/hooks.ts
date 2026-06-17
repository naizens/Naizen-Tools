import { useToolStore } from './toolStore'

// App / settings
export const useTheme                  = () => useToolStore((s) => s.theme)
export const useSetTheme               = () => useToolStore((s) => s.setTheme)
export const useCloseAction            = () => useToolStore((s) => s.closeAction)
export const useSetCloseAction         = () => useToolStore((s) => s.setCloseAction)
export const useRememberCloseAction    = () => useToolStore((s) => s.rememberCloseAction)
export const useSetRememberCloseAction = () => useToolStore((s) => s.setRememberCloseAction)
export const useAutostart              = () => useToolStore((s) => s.autostart)
export const useSetAutostart           = () => useToolStore((s) => s.setAutostart)

// Running state
export const useAllRunning     = () => useToolStore((s) => s.running)
export const useSetRunning     = () => useToolStore((s) => s.setRunning)
export const useAfkRunning     = () => useToolStore((s) => s.running.afk)
export const useClickerRunning = () => useToolStore((s) => s.running.clicker)
export const useAutoKeyRunning = () => useToolStore((s) => s.running.autokey)
export const useWholdRunning   = () => useToolStore((s) => s.running.whold)

// Macro config
export const useSetConfig      = () => useToolStore((s) => s.setConfig)
export const useAfkConfig      = () => useToolStore((s) => s.config.afk)
export const useClickerConfig  = () => useToolStore((s) => s.config.clicker)
export const useAutoKeyConfig  = () => useToolStore((s) => s.config.autokey)

// AFK tick
export const useAfkPresses   = () => useToolStore((s) => s.afkPresses)
export const useAfkRemaining = () => useToolStore((s) => s.afkRemaining)
export const useSetAfkTick   = () => useToolStore((s) => s.setAfkTick)

// iRacing — screenshot
export const useScreenshot    = () => useToolStore((s) => s.screenshot)
export const useSetScreenshot = () => useToolStore((s) => s.setScreenshot)

// iRacing — app hub
export const useIracingProfiles   = () => useToolStore((s) => s.iracingProfiles)
export const useActiveProfileId   = () => useToolStore((s) => s.activeProfileId)
export const useSetProfiles       = () => useToolStore((s) => s.setProfiles)
export const useSetActiveProfile  = () => useToolStore((s) => s.setActiveProfile)
export const useSetProfileApps    = () => useToolStore((s) => s.setProfileApps)

// iRacing — ini config
export const useIniFolder            = () => useToolStore((s) => s.iniFolder)
export const useSetIniFolder         = () => useToolStore((s) => s.setIniFolder)
export const useIniActiveProfileId   = () => useToolStore((s) => s.iniActiveProfileId)
export const useSetIniActiveProfile  = () => useToolStore((s) => s.setIniActiveProfile)
export const useIniManagedFiles      = () => useToolStore((s) => s.iniManagedFiles)
export const useSetIniManagedFiles   = () => useToolStore((s) => s.setIniManagedFiles)

// Tools — Word to PDF
export const useWordPdfFiles        = () => useToolStore((s) => s.wordPdfFiles)
export const useSetWordPdfFiles     = () => useToolStore((s) => s.setWordPdfFiles)
export const useWordPdfOutFolder    = () => useToolStore((s) => s.wordPdfOutFolder)
export const useSetWordPdfOutFolder = () => useToolStore((s) => s.setWordPdfOutFolder)
