"use client"

import { useState } from "react"
import { Settings, Moon, Sun, Monitor, ZoomIn } from "lucide-react"
import { usePreferences } from "@/contexts/preferences-context"
import { Button3d } from "@/components/ui/button-3d"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function PreferencesPanel() {
  const { theme, setTheme, highContrast, setHighContrast } = usePreferences()
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button3d
          variant="ghost"
          size="icon"
          className="fixed bottom-4 right-4 z-50 bg-slate-800/70 backdrop-blur-sm border border-pink-500/30 rounded-full h-12 w-12"
          aria-label="个性化设置"
        >
          <Settings className="h-5 w-5 text-pink-400" />
        </Button3d>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-slate-800 border-pink-500/30">
        <DialogHeader>
          <DialogTitle className="text-white">个性化设置</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <h4 className="font-medium text-white">主题</h4>
            <RadioGroup value={theme} onValueChange={(value) => setTheme(value as "light" | "dark" | "system")}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="light" id="light" />
                <Label htmlFor="light" className="flex items-center text-gray-300">
                  <Sun className="mr-2 h-4 w-4" />
                  浅色
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dark" id="dark" />
                <Label htmlFor="dark" className="flex items-center text-gray-300">
                  <Moon className="mr-2 h-4 w-4" />
                  深色
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="system" id="system" />
                <Label htmlFor="system" className="flex items-center text-gray-300">
                  <Monitor className="mr-2 h-4 w-4" />
                  系统
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ZoomIn className="h-4 w-4 text-gray-300" />
              <Label htmlFor="high-contrast" className="text-gray-300">
                高对比度
              </Label>
            </div>
            <Switch id="high-contrast" checked={highContrast} onCheckedChange={setHighContrast} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
