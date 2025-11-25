'use client'
import { ButtonGroup } from "./ui/group";
import { Button } from "./ui/button";
import { appModeSignal, setAppMode, useAppMode } from "@/services/app-mode.service";

import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";

import {
    Toggle,
    ToggleGroup,
    ToggleGroupSeparator,
} from "@/components/ui/toggle-group";

export default function ModeSwitcher() {
    return (
        <div className="fixed bottom-4 right-4">
            <ToggleGroup defaultValue={["dev"]} multiple={false} variant="outline" onValueChange={value => setAppMode(value[0])}>
                <Toggle aria-label="Toggle bold" value="dev">
                    Dev
                </Toggle>
                <ToggleGroupSeparator />
                <Toggle aria-label="Toggle italic" value="test">
                    Test
                </Toggle>
                <ToggleGroupSeparator />
                <Toggle aria-label="Toggle underline" value="prod">
                    Prod
                </Toggle>
            </ToggleGroup>
        </div>
    );
}