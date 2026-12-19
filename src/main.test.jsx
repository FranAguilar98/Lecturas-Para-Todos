import { expect, test, vi } from 'vitest'
import { screen, act } from '@testing-library/react'
import { worker } from './mocks/browser'

// En las pruebas no existe Service Worker: se simula solo el arranque del worker
vi.mock('./mocks/browser', () => ({
    worker: { start: vi.fn(() => Promise.resolve()) }
}))

test('activa MSW antes de dibujar la aplicación', async () => {
    document.body.innerHTML = '<div id="root"></div>'

    await act(async () => {
        await import('./main')
    })

    expect(worker.start).toHaveBeenCalledWith(expect.objectContaining({ onUnhandledRequest: 'bypass' }))
    expect(await screen.findByRole('link', { name: /Lecturas para Todos/i })).toBeInTheDocument()
})

test('en producción no arranca MSW y dibuja la aplicación', async () => {
    vi.resetModules()
    vi.stubEnv('DEV', false)
    document.body.innerHTML = '<div id="root"></div>'

    const { worker: workerNuevo } = await import('./mocks/browser')
    // El mock conserva las llamadas del test anterior, se limpian antes de medir
    workerNuevo.start.mockClear()

    await act(async () => {
        await import('./main')
    })

    expect(workerNuevo.start).not.toHaveBeenCalled()
    expect(await screen.findByRole('link', { name: /Lecturas para Todos/i })).toBeInTheDocument()

    vi.unstubAllEnvs()
})
