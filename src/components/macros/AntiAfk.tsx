import { memo, useCallback } from 'react'
import { useToolStore } from '@/store/toolStore'
import { useAfkRunning, useAfkConfig, useSetConfig, useAfkPresses, useAfkRemaining } from '@/store/hooks'
import Panel from '@/components/ui/Panel'
import Button from '@/components/ui/Button'
import Spinbox from '@/components/ui/Spinbox'
import StatusBadge from '@/components/ui/StatusBadge'
import WindowPicker from '@/components/ui/WindowPicker'
import HotkeyBox from '@/components/ui/HotkeyBox'
import Toggle from '@/components/ui/Toggle'

export default memo(function AntiAfk() {
  const running      = useAfkRunning()
  const config       = useAfkConfig()
  const setConfig    = useSetConfig()
  const afkPresses   = useAfkPresses()
  const afkRemaining = useAfkRemaining()

  const setSHold = useCallback((v: number) => setConfig('afk', { sHold: v }), [setConfig])
  const setIntervalMs = useCallback((v: number) => setConfig('afk', { intervalMs: v }), [setConfig])
  const setWindowTitle = useCallback((t: string) => setConfig('afk', { windowTitle: t }), [setConfig])
  const setHotkey = useCallback((raw: string | null) => setConfig('afk', { hotkey: raw }), [setConfig])
  const setEnterEnabled = useCallback(() => setConfig('afk', { enterEnabled: !useToolStore.getState().config.afk.enterEnabled }), [setConfig])
  const setEnterIntervalMs = useCallback((v: number) => setConfig('afk', { enterIntervalMs: v * 1000 }), [setConfig])

  const toggle = useCallback(() => {
    if (running) {
      window.api.stopTool('afk')
    } else {
      window.api.startTool('afk', config as unknown as Record<string, unknown>)
    }
  }, [running, config])

  return (
    <Panel title="Anti-AFK">
      <div className="flex items-center justify-between mb-4">
        <StatusBadge running={running} />
        {running && (
          <span className="text-xs font-mono text-muted/40">
            {afkPresses} presses · {afkRemaining}s
          </span>
        )}
      </div>

      <div className="space-y-4 mb-4">
        <Spinbox
          label="S-Hold"
          value={config.sHold}
          onChange={setSHold}
          min={50}
          max={5000}
          suffix="ms"
        />
        <Spinbox
          label="Pause"
          value={config.intervalMs}
          onChange={setIntervalMs}
          min={1000}
          max={3600000}
          suffix="ms"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-muted/50">Enter Key</span>
          <Toggle value={config.enterEnabled} onChange={() => setEnterEnabled()} disabled={running} />
        </div>
        {config.enterEnabled && (
          <Spinbox
            label="Enter Interval"
            value={Math.round(config.enterIntervalMs / 1000)}
            onChange={setEnterIntervalMs}
            min={1}
            max={3600}
            suffix="s"
          />
        )}
        <WindowPicker value={config.windowTitle} onChange={setWindowTitle} />
        <HotkeyBox tool="afk" value={config.hotkey} onChange={setHotkey} disabled={running} />
      </div>

      <Button variant={running ? 'danger' : 'primary'} onClick={toggle}>
        {running ? 'Stop' : 'Start'}
      </Button>
    </Panel>
  )
})
