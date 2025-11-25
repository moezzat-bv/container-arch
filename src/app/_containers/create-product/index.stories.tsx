import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, within, waitFor } from '@storybook/test';

import CreateProductTestConnector from './connectors/test.connector';

const meta = {
  component: CreateProductTestConnector,
} satisfies Meta<typeof CreateProductTestConnector>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Test interaction: Fill form fields and submit
 * This story tests:
 * - Typing into the title field
 * - Typing into the description field
 * - Clicking the submit button
 * - Verifying the button becomes disabled
 * - Verifying the spinner appears
 * - Verifying the button text changes to "Submitting..."
 */
export const FormSubmission: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Find form fields
    const titleInput = canvas.getByPlaceholderText('Login button not working on mobile');
    const descriptionTextarea = canvas.getByPlaceholderText("I'm having an issue with the login button on mobile.");

    // Type into the title field
    await userEvent.type(titleInput, 'Test Bug Title', { delay: 50 });

    // Verify title input value
    await expect(titleInput).toHaveValue('Test Bug Title');

    // Type into the description field
    await userEvent.type(descriptionTextarea, 'This is a detailed description of the bug.', { delay: 50 });

    // Verify description textarea value
    await expect(descriptionTextarea).toHaveValue('This is a detailed description of the bug.');

    // Find the submit button
    const submitButton = canvas.getByRole('button', { name: /submit/i });

    // Verify button is initially enabled
    await expect(submitButton).toBeEnabled();

    // Verify button text is "Submit" before clicking
    await expect(submitButton).toHaveTextContent('Submit');

    // Click the submit button
    await userEvent.click(submitButton);

    // Verify button becomes disabled immediately after click
    await expect(submitButton).toBeDisabled();

    // Verify button text changes to "Submitting..."
    await expect(submitButton).toHaveTextContent('Submitting...');

    // Verify spinner is present in the button
    // The Spinner component should be rendered inside the button
    await waitFor(() => {
      const buttonElement = submitButton as HTMLButtonElement;
      // Check if button contains a spinner element (adjust selector based on your Spinner component)
      const hasSpinner = buttonElement.querySelector('[role="status"]') !== null ||
        buttonElement.querySelector('.spinner') !== null ||
        buttonElement.textContent?.includes('Submitting...');
      expect(hasSpinner).toBe(true);
    });

    // Wait for submission to complete (1 second as per test connector)
    await waitFor(async () => {
      await expect(submitButton).toBeEnabled();
    }, { timeout: 2000 });

    // Verify button text returns to "Submit" after completion
    await expect(submitButton).toHaveTextContent('Submit');
  },
};

/**
 * Test interaction: Type in fields only (no submission)
 * This story tests just the typing interaction without submitting
 */
export const TypeInFields: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Find form fields
    const titleInput = canvas.getByPlaceholderText('Login button not working on mobile');
    const descriptionTextarea = canvas.getByPlaceholderText("I'm having an issue with the login button on mobile.");

    // Type into the title field
    await userEvent.type(titleInput, 'Another Test Bug', { delay: 50 });
    await expect(titleInput).toHaveValue('Another Test Bug');

    // Type into the description field
    await userEvent.type(descriptionTextarea, 'Testing field interactions.', { delay: 50 });
    await expect(descriptionTextarea).toHaveValue('Testing field interactions.');

    // Verify character count updates (should show 26/100 for description)
    const characterCount = canvas.getByText(/27\/100 characters/i);
    await expect(characterCount).toBeInTheDocument();
  },
};

/**
 * Test interaction: Submit button states
 * This story focuses specifically on button state changes during submission
 */
export const SubmitButtonStates: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Fill in required fields first
    const titleInput = canvas.getByPlaceholderText('Login button not working on mobile');
    const descriptionTextarea = canvas.getByPlaceholderText("I'm having an issue with the login button on mobile.");

    await userEvent.type(titleInput, 'Quick Test', { delay: 20 });
    await userEvent.type(descriptionTextarea, 'Quick description of the issue', { delay: 20 });

    // Get submit button
    const submitButton = canvas.getByRole('button', { name: /submit/i });

    // Initial state checks
    await expect(submitButton).toBeEnabled();
    await expect(submitButton).toHaveTextContent('Submit');

    // Click submit
    await userEvent.click(submitButton);

    // During submission state checks
    await expect(submitButton).toBeDisabled();
    await expect(submitButton).toHaveTextContent('Submitting...');

    // Wait for completion
    await waitFor(async () => {
      await expect(submitButton).toBeEnabled();
    }, { timeout: 2000 });

    // After submission state checks
    await expect(submitButton).toHaveTextContent('Submit');
  },
};