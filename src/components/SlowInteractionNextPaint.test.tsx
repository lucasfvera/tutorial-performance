import { userEvent } from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/react'
import { SlowInteractionNextPaint } from "@/components/SlowInteractionNextPaint"

describe('SlowInteractionNextPaint component', () => {
    it('Renders the component', () => {
        render(<SlowInteractionNextPaint />)

        const button = screen.getByRole('button', { name: /toggle/i })

        expect(button).toBeInTheDocument()
    })

    it('Toggles the content when clicking the button', async () => {
        const user = userEvent.setup()

        render(<SlowInteractionNextPaint />)

        const button = screen.getByRole('button', { name: /toggle/i })

        let text = screen.queryByText(/This is showing/i)
        expect(text).not.toBeInTheDocument()
        await user.click(button)

        await waitFor(() => {
            const text2 = screen.queryByText(/This is showing/i)
            expect(text2).toBeInTheDocument()
        }, { timeout: 5000 })

        await user.click(button)

        await waitFor(() => {
            const text2 = screen.queryByText(/This is showing/i)
            expect(text2).not.toBeInTheDocument()
        }, { timeout: 5000 })
    })
})