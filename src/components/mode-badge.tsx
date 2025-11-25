'use client'
import { useAppMode } from "@/services/app-mode.service";

export function ModeBadge() {
    const { current: appMode } = useAppMode()
    return <div className=" absolute bg-red-600 text-white p-2 z-50 rotate-45  right-0 top-0 translate-y-1/2 translate-x-20 px-24 ">
        {appMode === 'dev' && 'Dev'}
        {appMode === 'test' && 'Test'}
        {appMode === 'prod' && 'Prod'}
    </div>
}