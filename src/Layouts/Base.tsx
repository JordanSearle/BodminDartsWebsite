import type { ReactNode } from "react"
import Landscape from "../components/Landscape"
import NavBar from "../components/NavBar"
import PageTitle from "../components/PageTitle"

export type BaseLayoutProps = {
    /** Browser tab title */
    title: string
    heading: string
    intro: string
    /** Buttons under the intro */
    actions?: ReactNode
    /** Taller header with a larger heading, for the home page */
    large?: boolean
    children?: ReactNode
}

export default function BaseLayout({ title, heading, intro, actions, large = false, children }: BaseLayoutProps) {
    return (
        <div className="flex min-h-screen flex-col">
            <PageTitle title={title} />

            <header className="relative isolate overflow-hidden bg-linear-to-b from-sky to-dusk">
                <Landscape className={large ? "-z-10 h-[370px] lg:h-[620px]" : "-z-10 h-[300px] lg:h-[430px]"} />

                <div className="band">
                    <NavBar />

                    <div className={large ? "pt-5 pb-64 lg:pt-12 lg:pb-72" : "pt-4 pb-52 lg:pt-8 lg:pb-44"}>
                        <h1 className={large
                            ? "max-w-[10em] text-[clamp(2.4rem,6vw,4.5rem)]"
                            : "max-w-[12em] text-[clamp(2.2rem,4.5vw,3.5rem)]"}
                        >
                            {heading}
                        </h1>
                        <p className="mt-3.5 max-w-[31em] text-[19px]">{intro}</p>
                        {actions && <div className="mt-5 flex flex-wrap gap-3">{actions}</div>}
                    </div>
                </div>
            </header>

            <main className="grow">{children}</main>

            <footer className="band flex flex-wrap justify-between gap-x-8 gap-y-1 bg-night py-7 text-white">
                <p>Bodmin Darts League</p>
                <p>Website created by Jordan Searle</p>
            </footer>
        </div>
    )
}
