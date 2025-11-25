import { useEvents } from "../contract";
import CreateProductForm from "../create-product-form";
import { Provider } from "../contract";
import { Signal } from "@preact/signals-react";

export default function CreateProductProdConnector() {
    const events = useEvents({
        submit: (data) => {
            console.log('before submit')
            return new Promise((resolve) => setTimeout(() => {
                console.log('submit To Prod server', data)
                resolve()
            }, 1000))
        },
        saveDraft: (data) => { console.log('saveDraft', data) }
    });

    return <Provider data={{ name: new Signal(''), price: new Signal(0) }} events={events}>
        <CreateProductForm />
    </Provider>;
}