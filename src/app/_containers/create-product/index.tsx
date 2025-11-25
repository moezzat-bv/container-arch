'use client'
import { useAppMode } from "@/services/app-mode.service";
import CreateProductDevConnector from "./connectors/dev.connector";
import CreateProductTestConnector from "./connectors/test.connector";
import CreateProductProdConnector from "./connectors/prod.connector";

export default function CreateProductFeature({ forcedMode }: { forcedMode?: 'dev' | 'test' | 'prod' }) {
    const appMode = forcedMode ? forcedMode : useAppMode().current

    console.log(appMode)

    return (<div>

        {appMode === 'dev' && <CreateProductDevConnector />}
        {appMode === 'test' && <CreateProductTestConnector />}
        {appMode === 'prod' && <CreateProductProdConnector />}
    </div>)
}