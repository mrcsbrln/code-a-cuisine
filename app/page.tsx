import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-dvh bg-olive-green flex">
      <div className="max-w-360 w-full flex mx-auto px-2">
        <div className="flex flex-col flex-1">
          <header className="flex h-34">
            <Image
              src="/images/logo.svg"
              alt="branding"
              width={142}
              height={48}
            />
          </header>
          <div className="flex flex-col flex-1 justify-between gap-2 mt-20">
            <div className="flex flex-col text-creamy">
              <span className="text-2xl font-semibold md:text-4xl">
                AI-Powered recipe generator
              </span>
              <h1 className="text-6xl font-ubuntu font-bold mt-2 md:text-8xl">
                Code à Cuisine
              </h1>
              <Link
                href="/generate-recipe"
                className="w-fit bg-creamy py-4 px-6 mt-20 rounded-2xl md:text-2xl text-office-green font-medium"
              >
                Get started
              </Link>
            </div>

            <div className="flex items-center text-creamy mb-20 gap-8">
              <span className="font-ubuntu font-medium text-3xl">
                Hungry for inspiration?
              </span>
              <Link href="/cookbook" className="text-xl">
                Go to cookbook <span className="text-2xl">→</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between max-h-full min-h-full absolute right-0 translate-x-1/2 lg:relative lg:translate-x-0">
          <Image
            src="/images/hero-plate-1.png"
            alt="plate with food"
            width={470}
            height={470}
          />
          <Image
            src="/images/hero-plate-2.png"
            alt="plate with food"
            width={470}
            height={470}
            className="absolute top-1/2 -translate-y-1/2 z-10"
          />
          <Image
            src="/images/hero-plate-3.png"
            alt="plate with food"
            width={470}
            height={470}
            className="z-20"
          />
        </div>
      </div>
    </main>
  );
}
