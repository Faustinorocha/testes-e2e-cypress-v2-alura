export const isMobile = () => {

    const width = Cypress.config('viewportWidth')
    const breakpoint = Cypress.env("mobileViewportWidthBreakpoint")

    console.log(`Verificando Resolução - Atual: ${width}px | Breakpoint: ${breakpoint}`)

    return width < breakpoint
};