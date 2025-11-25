
import CreateProductFeature from "./_containers/create-product";
import ModeSwitcher from "@/components/mode-switcher";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <CreateProductFeature />
    </div>
  );
}
